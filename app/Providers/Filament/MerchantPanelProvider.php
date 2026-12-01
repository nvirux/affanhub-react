<?php

namespace App\Providers\Filament;

use App\Filament\Merchant\Pages\Auth\EditProfile;
use App\Filament\Merchant\Pages\Auth\EmailVerificationPrompt;
use App\Filament\Merchant\Pages\Auth\Register;
use App\Filament\Merchant\Pages\Dashboard;
use App\Filament\Merchant\Pages\RegisterStore;
use App\Filament\Merchant\Pages\WholesaleRates;
use App\Http\Middleware\EnsureMerchantHasPhone;
use App\Http\Middleware\RememberActiveStore;
use App\Models\Store;
use Filament\Auth\MultiFactor\App\AppAuthentication;
use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\AuthenticateSession;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
use Filament\Navigation\NavigationItem;
use Filament\Panel;
use Filament\PanelProvider;
use Filament\Support\Colors\Color;
use Filament\View\PanelsRenderHook;
use Filament\Widgets\AccountWidget;
use Filament\Widgets\FilamentInfoWidget;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\Facades\Route;
use Illuminate\View\Middleware\ShareErrorsFromSession;

class MerchantPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->id('merchant')->domain('merchant.'.(parse_url(config('app.url'), PHP_URL_HOST) ?? 'localhost'))
            ->path('')
            ->login()
            ->passwordReset()
            ->profile(EditProfile::class, isSimple: false)
            ->multiFactorAuthentication([
                AppAuthentication::make()
                    ->brandName('AffanHub Merchant')
                    ->recoverable(),
            ])
            ->registration(Register::class)
            ->emailVerification(EmailVerificationPrompt::class)
            ->authGuard('owner')
            ->authPasswordBroker('owners')
            ->tenant(Store::class, slugAttribute: 'public_id')
            ->tenantRegistration(RegisterStore::class)
            ->tenantMiddleware([
                RememberActiveStore::class,
            ])
            ->colors([
                'primary' => Color::Amber,
            ])
            ->databaseNotifications()
            ->databaseNotificationsPolling('30s')
            ->discoverResources(in: app_path('Filament/Merchant/Resources'), for: 'App\Filament\Merchant\Resources')
            ->discoverPages(in: app_path('Filament/Merchant/Pages'), for: 'App\Filament\Merchant\Pages')
            ->navigationGroups([
                'Services & Layout',
                'VTU Services',
                'Identity Services',
                'CAC Services',
                'Finance & Wallet',
                'Customers & Growth',
                'Settings',
                'Help & Resources',
            ])
            ->navigationItems([
                NavigationItem::make('Guides & Blog')
                    ->url(fn () => rtrim(config('app.url'), '/').'/blog', shouldOpenInNewTab: true)
                    ->icon('heroicon-o-book-open')
                    ->group('Help & Resources')
                    ->sort(2),
            ])
            ->pages([
                Dashboard::class,
            ])
            ->authenticatedTenantRoutes(function () {
                Route::get('/wholesale-rates', function () {
                    return redirect()->to(WholesaleRates::getUrl(parameters: request()->query()), 301);
                })->name('pages.wholesale-rates.legacy');
            })
            ->renderHook(
                PanelsRenderHook::BODY_START,
                fn () => view('filament.merchant.components.impersonation-banner')
            )
            ->renderHook(
                PanelsRenderHook::BODY_START,
                fn () => view('filament.merchant.components.subscription-banner')
            )
            ->renderHook(
                PanelsRenderHook::BODY_START,
                fn () => view('filament.merchant.components.two-factor-banner')
            )
            ->renderHook(
                PanelsRenderHook::USER_MENU_BEFORE,
                fn () => view('filament.merchant.components.header-support-menu')
            )
            ->renderHook(
                PanelsRenderHook::AUTH_LOGIN_FORM_AFTER,
                fn () => view('filament.merchant.components.social-login-buttons')
            )
            ->renderHook(
                PanelsRenderHook::AUTH_REGISTER_FORM_AFTER,
                fn () => view('filament.merchant.components.social-login-buttons')
            )
            ->renderHook(
                PanelsRenderHook::HEAD_END,
                fn () => view('filament.merchant.components.meta-pixel')
            )
            ->discoverWidgets(in: app_path('Filament/Merchant/Widgets'), for: 'App\Filament\Merchant\Widgets')
            ->widgets([
                // AccountWidget::class,
                // FilamentInfoWidget::class,
            ])->sidebarCollapsibleOnDesktop()
            ->middleware([
                EncryptCookies::class,
                AddQueuedCookiesToResponse::class,
                StartSession::class,
                AuthenticateSession::class,
                ShareErrorsFromSession::class,
                PreventRequestForgery::class,
                SubstituteBindings::class,
                DisableBladeIconComponents::class,
                DispatchServingFilamentEvent::class,
            ])
            ->authMiddleware([
                Authenticate::class,
                EnsureMerchantHasPhone::class,
                RememberActiveStore::class,
            ]);
    }
}
