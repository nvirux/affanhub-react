<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        {{-- Tenant Favicon, Dynamic First-Letter Fallback, or Central System Default --}}
        @if(tenant() && tenant('favicon_path'))
            <link rel="icon" href="{{ \Illuminate\Support\Facades\Storage::url(tenant('favicon_path')) }}" sizes="any">
            <link rel="apple-touch-icon" href="{{ \Illuminate\Support\Facades\Storage::url(tenant('favicon_path')) }}">
        @elseif(tenant())
            @php
                $favStoreName = trim((string) (tenant('name') ?? 'S'));
                $favInitial = mb_strtoupper(mb_substr($favStoreName !== '' ? $favStoreName : 'S', 0, 1));
                $rawFavColor = (string) (tenant('primary_color') ?: '#059669');
                $favBgColor = preg_match('/^#[0-9a-fA-F]{3,8}$/', $rawFavColor) ? $rawFavColor : '#059669';
                $favTextColor = \App\Services\Branding\ColorHelper::getContrastForeground($favBgColor);
                $favSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="' . $favBgColor . '"/><text x="50%" y="52%" dominant-baseline="central" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="34" font-weight="800" fill="' . $favTextColor . '">' . e($favInitial) . '</text></svg>';
                $favDataUri = 'data:image/svg+xml,' . rawurlencode($favSvg);
            @endphp
            <link rel="icon" href="{{ $favDataUri }}" type="image/svg+xml">
            <link rel="shortcut icon" href="{{ $favDataUri }}" type="image/svg+xml">
        @else
            <link rel="icon" href="/affan-icon.png" type="image/png">
            <link rel="shortcut icon" href="/affan-icon.png" type="image/png">
            <link rel="apple-touch-icon" href="/affan-icon.png">
        @endif

        {{-- Dynamic App Name for Inertia Head and Title Resolvers --}}
        <meta name="app-name" content="{{ tenant() ? tenant('name') : config('app.name', 'AffanHub') }}">

        @php
            $post = $page['props']['post'] ?? null;
            $appName = tenant() ? tenant('name') : config('app.name', 'AffanHub');

            if ($post) {
                $metaTitle = ($post['seo_title'] ?? $post['title']) . ' — ' . $appName;
                $metaDescription = $post['seo_description'] ?? $post['excerpt'] ?? 'Discover insights, guides, and updates from ' . $appName;

                $metaImage = null;
                if (!empty($post['cover_image_url'])) {
                    $metaImage = str_starts_with($post['cover_image_url'], 'http')
                        ? $post['cover_image_url']
                        : url($post['cover_image_url']);
                } else {
                    $metaImage = url('/affan-icon.png');
                }

                $metaUrl = url('/blog/' . ($post['slug'] ?? ''));
                $metaType = 'article';
            } else {
                $storeName = tenant() ? (tenant('name') ?: 'Store') : config('app.name', 'AffanHub');

                if (tenant()) {
                    $subtitle = tenant('dashboard_subtitle') ?: tenant('tagline');
                    $metaTitle = $storeName . ($subtitle ? ' — ' . $subtitle : ' — Cheap Data, Airtime & VTU in Nigeria');

                    $storeDesc = tenant('description');
                    $metaDescription = !empty($storeDesc)
                        ? $storeDesc
                        : 'Buy cheap MTN, Airtel, Glo & 9mobile data bundles, airtime top-ups, cable TV subscriptions, and electricity bills with instant delivery on ' . $storeName . '.';

                    // Canonical URL: always points to the authoritative primary custom domain or primary store URL
                    $storeBaseUrl = rtrim(tenant()->getStoreUrl(), '/');
                    $path = request()->getPathInfo();
                    $metaUrl = $storeBaseUrl . ($path === '/' ? '' : $path);
                    if (empty($metaUrl)) {
                        $metaUrl = $storeBaseUrl;
                    }

                    $metaImage = null;
                    if (tenant('logo_path')) {
                        $metaImage = \Illuminate\Support\Facades\Storage::url(tenant('logo_path'));
                        if (!str_starts_with($metaImage, 'http')) {
                            $metaImage = url($metaImage);
                        }
                    } elseif (tenant('favicon_path') && !str_ends_with(strtolower((string) tenant('favicon_path')), '.svg') && !str_ends_with(strtolower((string) tenant('favicon_path')), '.ico')) {
                        $metaImage = \Illuminate\Support\Facades\Storage::url(tenant('favicon_path'));
                        if (!str_starts_with($metaImage, 'http')) {
                            $metaImage = url($metaImage);
                        }
                    } else {
                        $brandHash = substr(md5($storeName . '|' . (tenant('primary_color') ?? '')), 0, 8);
                        $metaImage = $storeBaseUrl . '/brand-preview.png?v=' . $brandHash;
                    }
                } else {
                    $metaTitle = config('app.name', 'AffanHub') . ' — Automated Telecom & VTU Reselling Platform';
                    $metaDescription = 'All-in-one automated VTU & digital telecom reselling platform. Sell airtime, data, cable TV, and electricity with instant delivery.';
                    $metaImage = url('/affan-icon.png');
                    $metaUrl = request()->url();
                }

                $metaType = 'website';
            }
        @endphp

        {{-- Server-Rendered SEO & Social Meta Tags (Read immediately by WhatsApp, Facebook, Googlebot, Twitter) --}}
        <meta name="robots" content="index, follow">
        <meta name="description" content="{{ $metaDescription }}">
        <link rel="canonical" href="{{ $metaUrl }}">

        {{-- Google Search Console Verification Tag --}}
        @if(tenant() && tenant('google_site_verification'))
            <meta name="google-site-verification" content="{{ tenant('google_site_verification') }}">
        @elseif(!tenant() && config('services.google.site_verification'))
            <meta name="google-site-verification" content="{{ config('services.google.site_verification') }}">
        @endif

        <!-- Open Graph / WhatsApp / Facebook -->
        <meta property="og:type" content="{{ $metaType }}">
        <meta property="og:site_name" content="{{ $appName }}">
        <meta property="og:url" content="{{ $metaUrl }}">
        <meta property="og:title" content="{{ $metaTitle }}">
        <meta property="og:description" content="{{ $metaDescription }}">
        <meta property="og:image" content="{{ $metaImage }}">
        <meta property="og:image:secure_url" content="{{ $metaImage }}">
        <meta property="og:image:alt" content="{{ $metaTitle }}">

        <!-- Twitter / X Cards -->
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:url" content="{{ $metaUrl }}">
        <meta name="twitter:title" content="{{ $metaTitle }}">
        <meta name="twitter:description" content="{{ $metaDescription }}">
        <meta name="twitter:image" content="{{ $metaImage }}">

        {{-- Mobile App & Browser Theme Color for Dynamic Status Bar --}}
        @php
            $storeThemeColor = tenant() && tenant('primary_color') ? tenant('primary_color') : '#10b981';
        @endphp
        <meta name="theme-color" content="{{ $storeThemeColor }}">
        <meta name="mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-status-bar-style" content="default">

        <script>
            (function() {
                const storeColor = '{{ $storeThemeColor }}';
                if (window.AffanBridge && typeof window.AffanBridge.setStatusBarColor === 'function') {
                    window.AffanBridge.setStatusBarColor(storeColor);
                }
                document.addEventListener('DOMContentLoaded', function() {
                    if (window.AffanBridge && typeof window.AffanBridge.setStatusBarColor === 'function') {
                        window.AffanBridge.setStatusBarColor(storeColor);
                    }
                });
            })();
        </script>

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ $metaTitle }}</title>
        </x-inertia::head>

        {{-- Tenant Dynamic Brand Theme & Foreground Contrast (Loaded last to ensure absolute cascade priority) --}}
        @if(tenant() && tenant('primary_color'))
            @php
                $tenantPrimary = tenant('primary_color');
                $tenantForeground = \App\Services\Branding\ColorHelper::getContrastForeground($tenantPrimary);
            @endphp
            <style id="tenant-brand-theme">
                :root, html, body {
                    --primary: {{ $tenantPrimary }} !important;
                    --color-primary: {{ $tenantPrimary }} !important;
                    --primary-foreground: {{ $tenantForeground }} !important;
                    --color-primary-foreground: {{ $tenantForeground }} !important;
                    --ring: {{ $tenantPrimary }} !important;
                    --color-ring: {{ $tenantPrimary }} !important;
                }
                .dark, html.dark, body.dark {
                    --primary: {{ $tenantPrimary }} !important;
                    --color-primary: {{ $tenantPrimary }} !important;
                    --primary-foreground: {{ $tenantForeground }} !important;
                    --color-primary-foreground: {{ $tenantForeground }} !important;
                    --ring: {{ $tenantPrimary }} !important;
                    --color-ring: {{ $tenantPrimary }} !important;
                }
            </style>
        @endif

        {{-- Meta Pixel for Central Marketing & Registration Funnel (Only on AffanHub central website) --}}
        @if(!tenant())
            @php
                $testEventCode = request()->query('test_event_code') 
                    ?? session('meta_test_event_code') 
                    ?? env('META_TEST_EVENT_CODE');

                if (request()->filled('test_event_code')) {
                    session(['meta_test_event_code' => request()->query('test_event_code')]);
                }
            @endphp
            <!-- Meta Pixel Code -->
            <script>
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');

                try {
                    const urlParams = new URLSearchParams(window.location.search);
                    const urlTestCode = urlParams.get('test_event_code');
                    if (urlTestCode) {
                        localStorage.setItem('meta_test_event_code', urlTestCode);
                    }
                } catch (e) {}

                const storedTestCode = (function() {
                    try {
                        return localStorage.getItem('meta_test_event_code') || @json($testEventCode);
                    } catch(e) {
                        return @json($testEventCode);
                    }
                })();

                if (storedTestCode) {
                    fbq('init', '1955741159167125', {}, { test_event_code: storedTestCode });
                    fbq('track', 'PageView', {}, { test_event_code: storedTestCode });
                } else {
                    fbq('init', '1955741159167125');
                    fbq('track', 'PageView');
                }
            </script>
            <noscript>
                <img height="1" width="1" style="display:none"
                     src="https://www.facebook.com/tr?id=1955741159167125&ev=PageView&noscript=1" />
            </noscript>
            <!-- End Meta Pixel Code -->

            @if(session()->has('pixel_event'))
                @php
                    $pixelEvent = session()->pull('pixel_event');
                    $eventParams = $pixelEvent['params'] ?? [];
                    if (!empty($testEventCode) && !isset($eventParams['test_event_code'])) {
                        $eventParams['test_event_code'] = $testEventCode;
                    }
                @endphp
                <script>
                    (function() {
                        if (typeof window.fbq !== 'function') return;
                        const params = @json($eventParams);
                        let testCode = params.test_event_code;
                        try {
                            testCode = testCode || localStorage.getItem('meta_test_event_code');
                        } catch(e) {}

                        if (testCode) {
                            params.test_event_code = testCode;
                            window.fbq('track', '{{ $pixelEvent['event'] }}', params, { test_event_code: testCode });
                        } else {
                            window.fbq('track', '{{ $pixelEvent['event'] }}', params);
                        }
                    })();
                </script>
            @endif
        @endif
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
