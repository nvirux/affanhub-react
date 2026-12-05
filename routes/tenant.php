<?php

declare(strict_types=1);

use App\Http\Controllers\Auth\ForgotPinController;
use App\Http\Controllers\Auth\TenantAuthController;
use App\Http\Controllers\Auth\TenantPinSetupController;
use App\Http\Controllers\Auth\TransactionPinController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EarnController;
/*
|--------------------------------------------------------------------------
| Tenant Routes
|--------------------------------------------------------------------------
|
| Here you can register the tenant routes for your application.
| These routes are loaded by the TenantRouteServiceProvider.
|
| Feel free to customize them however you want. Good luck!
|
*/

use App\Http\Controllers\MobileAppDownloadController;
use App\Http\Controllers\ServicesController;
use App\Http\Controllers\StorefrontController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\VirtualAccountController;
use App\Http\Controllers\WalletController;
use App\Http\Middleware\CheckTenantAccess;
use App\Models\Transaction;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Stancl\Tenancy\Middleware\InitializeTenancyByDomain;
use Stancl\Tenancy\Middleware\PreventAccessFromCentralDomains;

Route::middleware([
    'web',
    InitializeTenancyByDomain::class,
    PreventAccessFromCentralDomains::class,
    CheckTenantAccess::class,
])->group(function () {

    // Make authentication routes tenant-aware!
    Route::post('/login/check-identifier', [TenantAuthController::class, 'checkIdentifier'])
        ->name('login.check-identifier')
        ->middleware('throttle:30,1');

    Route::post('/login/biometric', [TenantAuthController::class, 'biometricLogin'])
        ->name('login.biometric')
        ->middleware('throttle:15,1');

    Route::post('/register/validate-step-1', [TenantAuthController::class, 'validateRegisterStep1'])
        ->name('register.validate-step-1')
        ->middleware('throttle:30,1');

    // Forgot / Reset PIN routes
    Route::middleware(['guest'])->group(function () {
        Route::get('/forgot-pin', [ForgotPinController::class, 'create'])->name('pin.request');
        Route::post('/forgot-pin', [ForgotPinController::class, 'store'])->name('pin.email');
        Route::get('/reset-pin/{token}', [ForgotPinController::class, 'edit'])->name('pin.reset');
        Route::post('/reset-pin', [ForgotPinController::class, 'update'])->name('pin.update');
    });

    Route::group([
        'namespace' => 'Laravel\Fortify\Http\Controllers',
    ], function () {
        require base_path('vendor/laravel/fortify/routes/routes.php');
    });

    // PIN Setup for legacy password users & Biometrics
    Route::middleware(['auth'])->group(function () {
        Route::get('/setup-pin', [TenantPinSetupController::class, 'show'])->name('pin.setup');
        Route::post('/setup-pin', [TenantPinSetupController::class, 'store'])->name('pin.setup.store');

        // Transaction PIN Setup
        Route::get('/setup-transaction-pin', [TransactionPinController::class, 'create'])->name('transaction-pin.setup');
        Route::post('/setup-transaction-pin', [TransactionPinController::class, 'store'])->name('transaction-pin.setup.store');

        // Biometric Token Management
        Route::post('/user/biometric-token', [TenantAuthController::class, 'generateBiometricToken'])->name('user.biometric-token');
        Route::delete('/user/biometric-token', [TenantAuthController::class, 'revokeBiometricToken'])->name('user.biometric-token.revoke');
    });

    // Customer Dashboard
    Route::middleware(['auth', 'verified'])->group(function () {
        Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
        Route::get('/user/dashboard', [DashboardController::class, 'index'])->name('user.dashboard');
        Route::get('/services', [ServicesController::class, 'index'])->name('services.index');

        Route::post('/virtual-account/generate', [VirtualAccountController::class, 'generate'])
            ->name('virtual-account.generate');

        Route::get('/earn', [EarnController::class, 'index'])->name('earn');
        Route::get('/wallet', [WalletController::class, 'index'])->name('wallet');

        Route::get('/transactions', [TransactionController::class, 'index'])->name('transactions.index');
        Route::get('/transactions/{reference}', [TransactionController::class, 'show'])->name('transactions.show');

        require __DIR__.'/vtu.php';
        require __DIR__.'/identity.php';
        require __DIR__.'/cac.php';
    });

    // Legacy Auth URL Redirects (for mobile apps pointing to /auth/login
    Route::redirect('/auth/login', '/login');
    Route::redirect('/auth/register', '/register');

    // Support & Contact Page
    Route::get('/contact', function () {
        return Inertia::render('Storefront/Contact');
    })->name('contact');

    // Privacy Policy Page
    Route::get('/privacy-policy', function () {
        return Inertia::render('Storefront/PrivacyPolicy');
    })->name('privacy-policy');
    // Mobile App Direct APK Download on Storefront domain
    Route::get('/app/download', [MobileAppDownloadController::class, 'downloadStorefront'])
        ->name('store.mobile-app.download');

    // Dynamic Store Brand Preview PNG for WhatsApp / Open Graph (when store has no custom logo)
    Route::get('/brand-preview.png', [StorefrontController::class, 'brandPreview'])
        ->name('store.brand-preview');

    // Merchant Admin Redirect (e.g. store.affanhub.com/admin -> merchant.affanhub.com)
    Route::get('/admin/{any?}', function () {
        return redirect()->away(route('filament.merchant.tenant'));
    })->where('any', '.*')->name('store.admin');

    // Customer Settings
    require __DIR__.'/settings.php';
});
