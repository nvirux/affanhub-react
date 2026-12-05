<?php

namespace App\Http\Controllers;

use App\Services\Branding\ColorHelper;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;

class StorefrontController extends Controller
{
    /**
     * Display the Storefront Landing Page.
     */
    public function index(Request $request)
    {
        $store = tenant();

        // Normalize WhatsApp chat bubble phone number
        $whatsappChatPhone = null;
        if (! empty($store?->whatsapp_chat_phone)) {
            $phone = preg_replace('/\D/', '', $store->whatsapp_chat_phone);
            if (str_starts_with($phone, '0')) {
                $phone = '234'.substr($phone, 1);
            }
            $whatsappChatPhone = $phone;
        }

        // Normalize social WhatsApp contact link (preserves group links or formats phone numbers)
        $socialWhatsapp = null;
        if (! empty($store?->social_whatsapp)) {
            $val = trim($store->social_whatsapp);
            if (str_starts_with($val, 'http://') || str_starts_with($val, 'https://')) {
                $socialWhatsapp = $val;
            } else {
                $phone = preg_replace('/\D/', '', $val);
                if (str_starts_with($phone, '0')) {
                    $phone = '234'.substr($phone, 1);
                }
                $socialWhatsapp = ! empty($phone) ? "https://wa.me/{$phone}" : null;
            }
        }

        $template = $store?->landing_page_template ?? 'default';

        $mobileApp = $store?->mobileApp;
        $hasApp = (bool) ($mobileApp && $mobileApp->isReady());

        // Strictly whitelist only safe public visual branding fields
        $publicStore = [
            'name' => $store?->name ?? 'Store',
            'description' => $store?->description ?? '',
            'contact_email' => $store?->contact_email ?? '',
            'contact_phone' => $store?->contact_phone ?? '',
            'contact_phone_2' => $store?->contact_phone_2 ?? '',
            'primary_color' => $store?->primary_color ?? '#F97316',
            'dashboard_subtitle' => $store?->dashboard_subtitle ?? '',
            'logo_url' => ($store && $store->logo_path) ? Storage::url($store->logo_path) : null,
            'favicon_url' => ($store && $store->favicon_path) ? Storage::url($store->favicon_path) : null,
            'whatsapp_chat_enabled' => ! empty($whatsappChatPhone),
            'whatsapp_chat_phone' => $whatsappChatPhone,
            'whatsapp_chat_message' => $store?->whatsapp_chat_message ?? 'Hello',
            'social_whatsapp' => $socialWhatsapp,
            'social_instagram' => $store?->social_instagram ?? '',
            'social_facebook' => $store?->social_facebook ?? '',
            'landing_page_template' => $template,
            'has_mobile_app' => $hasApp,
            'app_download_url' => $hasApp ? '/app/download' : null,
        ];

        $component = match ($template) {
            'classic', 'legacy', 'v1' => 'Storefront/Themes/Classic',
            'cobalt' => 'Storefront/Themes/Cobalt',
            'vantage' => 'Storefront/Themes/Vantage',
            'refract' => 'Storefront/Themes/Refract',
            'default', 'yushpay' => 'Storefront/Themes/Default',
            default => 'Storefront/Themes/Default',
        };

        return inertia($component, [
            'store' => $publicStore,
        ]);
    }

    /**
     * Render a crisp dynamic PNG brand preview icon (first letter + primary color)
     * for WhatsApp/Open Graph link previews when a store has no custom logo uploaded.
     */
    public function brandPreview(): Response
    {
        $store = tenant();
        $storeName = trim((string) ($store?->name ?? 'Store'));
        $initial = mb_strtoupper(mb_substr($storeName !== '' ? $storeName : 'S', 0, 1));

        $rawColor = (string) ($store?->primary_color ?: '#2563EB');
        $bgHex = ColorHelper::isValidHex($rawColor) ? ColorHelper::normalizeHex($rawColor) : '#2563EB';
        $fgHex = ColorHelper::getContrastForeground($bgHex);

        $bgRgb = sscanf($bgHex, '#%02x%02x%02x') ?: [37, 99, 235];
        $fgRgb = sscanf($fgHex, '#%02x%02x%02x') ?: [255, 255, 255];

        $size = 512;
        $img = imagecreatetruecolor($size, $size);
        imagealphablending($img, true);

        $bgColor = imagecolorallocate($img, $bgRgb[0], $bgRgb[1], $bgRgb[2]);
        imagefill($img, 0, 0, $bgColor);

        // Subtle soft highlight orb in the top-right corner for depth
        $highlight = imagecolorallocatealpha($img, 255, 255, 255, 112);
        imagefilledellipse($img, 420, 92, 340, 340, $highlight);

        $fgColor = imagecolorallocate($img, $fgRgb[0], $fgRgb[1], $fgRgb[2]);

        $fontCandidates = [
            'C:\\Windows\\Fonts\\segoeuib.ttf',
            'C:\\Windows\\Fonts\\arialbd.ttf',
            '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
            '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
            '/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf',
            '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf',
        ];

        $fontPath = null;
        foreach ($fontCandidates as $candidate) {
            if (is_file($candidate)) {
                $fontPath = $candidate;
                break;
            }
        }

        if ($fontPath && function_exists('imagettftext')) {
            $fontSize = 230;
            $bbox = imagettfbbox($fontSize, 0, $fontPath, $initial);
            $textWidth = abs($bbox[2] - $bbox[0]);
            $textHeight = abs($bbox[7] - $bbox[1]);
            $x = (int) round(($size - $textWidth) / 2 - $bbox[0]);
            $y = (int) round(($size + $textHeight) / 2 - $bbox[1]);

            imagettftext($img, $fontSize, 0, $x, $y, $fgColor, $fontPath, $initial);
        } else {
            // Fallback using GD built-in bitmap font scaled up smoothly onto a temporary canvas
            $glyphCanvas = imagecreatetruecolor(24, 24);
            $tmpBg = imagecolorallocate($glyphCanvas, $bgRgb[0], $bgRgb[1], $bgRgb[2]);
            $tmpFg = imagecolorallocate($glyphCanvas, $fgRgb[0], $fgRgb[1], $fgRgb[2]);
            imagefill($glyphCanvas, 0, 0, $tmpBg);
            imagestring($glyphCanvas, 5, 8, 4, $initial, $tmpFg);
            imagecopyresampled($img, $glyphCanvas, 64, 64, 0, 0, 384, 384, 24, 24);
            imagedestroy($glyphCanvas);
        }

        ob_start();
        imagepng($img);
        $png = (string) ob_get_clean();
        imagedestroy($img);

        return response($png, 200, [
            'Content-Type' => 'image/png',
            'Cache-Control' => 'public, max-age=3600',
        ]);
    }
}
