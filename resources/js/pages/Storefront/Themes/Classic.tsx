import { Head, Link, usePage } from '@inertiajs/react';
import {
    Smartphone,
    Wifi,
    Tv,
    GraduationCap,
    ShieldCheck,
    FileBadge,
    Building2,
    CreditCard,
    Menu,
    X,
    ArrowUpRight,
    Zap,
    Lock,
    Clock,
    Check,
    Download,
} from 'lucide-react';
import { useState } from 'react';
import './Classic.css';

export default function ClassicTheme() {
    const { store, auth } = usePage<any>().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const storeName = store?.name || 'Your Store';
    const storeInitial = storeName.charAt(0).toUpperCase();
    const storeDescription =
        store?.description ||
        `Welcome to ${storeName}. Airtime, data bundles, utility bills, and identity verifications delivered with automated speed 24/7.`;
    const isLoggedIn = Boolean(auth?.user);
    const hasApp = Boolean(store?.has_mobile_app && store?.app_download_url);

    const providers = [
        'MTN',
        'Airtel',
        'GLO',
        '9Mobile',
        'DSTV',
        'GOtv',
        'Startimes',
        'WAEC',
        'JAMB',
        'NECO',
    ];

    return (
        <div className="storefront-theme flex min-h-screen flex-col bg-white text-slate-900 selection:bg-primary/15 selection:text-slate-900">
            <Head title={`${storeName} | Digital Services & Verification`}>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Mono:wght@400;500;700&family=Host+Grotesk:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            {/* ─── NAVIGATION BAR ─── */}
            <header className="sticky top-0 z-[var(--z-sticky-nav)] border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-[var(--container)] items-center justify-between gap-6 px-4 sm:px-6">
                    {/* Brand Identifier */}
                    <div className="flex shrink-0 items-center gap-3">
                        {store?.logo_url ? (
                            <img
                                src={store.logo_url}
                                alt={storeName}
                                className="h-8 max-w-[150px] object-contain"
                            />
                        ) : (
                            <div className="flex items-center gap-2.5">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold tracking-tight text-primary-foreground shadow-sm shadow-primary/20">
                                    {storeInitial}
                                </div>
                                <span className="text-sm font-semibold tracking-tight text-slate-900">
                                    {storeName}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Desktop Navigation Links */}
                    <nav
                        className="hidden items-center gap-6 md:flex"
                        aria-label="Main Navigation"
                    >
                        <a
                            href="#services"
                            className="text-xs font-medium text-slate-600 transition-colors duration-[var(--dur-short)] hover:text-slate-900"
                        >
                            Services
                        </a>
                        <a
                            href="#how-it-works"
                            className="text-xs font-medium text-slate-600 transition-colors duration-[var(--dur-short)] hover:text-slate-900"
                        >
                            How it works
                        </a>
                        {hasApp && store?.app_download_url && (
                            <a
                                href={store.app_download_url}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-opacity duration-[var(--dur-short)] hover:opacity-80"
                            >
                                <Download
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                />
                                <span>Download APK</span>
                            </a>
                        )}
                    </nav>

                    {/* Desktop User Actions */}
                    <div className="hidden items-center gap-3 md:flex">
                        {isLoggedIn ? (
                            <Link
                                href="/dashboard"
                                className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-opacity duration-[var(--dur-short)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-primary"
                            >
                                <span>Dashboard</span>
                                <ArrowUpRight
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="rounded-[var(--radius-pill)] border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-[var(--dur-short)] hover:border-slate-300 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-primary"
                                >
                                    Sign in
                                </Link>
                                <Link
                                    href="/register"
                                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-opacity duration-[var(--dur-short)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-primary"
                                >
                                    <span>Get started</span>
                                    <ArrowUpRight
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                    />
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Drawer Toggle */}
                    <button
                        type="button"
                        aria-label={
                            mobileMenuOpen
                                ? 'Close navigation menu'
                                : 'Open navigation menu'
                        }
                        className="p-2 text-slate-600 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50 md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? (
                            <X className="h-5 w-5" aria-hidden="true" />
                        ) : (
                            <Menu className="h-5 w-5" aria-hidden="true" />
                        )}
                    </button>
                </div>

                {/* Mobile Drawer */}
                {mobileMenuOpen && (
                    <div className="space-y-3 border-t border-slate-100 bg-white px-4 py-4 md:hidden">
                        <div className="space-y-1">
                            <a
                                href="#services"
                                onClick={() => setMobileMenuOpen(false)}
                                className="block rounded-[var(--radius-pill)] px-3 py-2 text-sm text-slate-700 transition-colors duration-[var(--dur-short)] hover:bg-slate-50 hover:text-slate-900"
                            >
                                Services
                            </a>
                            <a
                                href="#how-it-works"
                                onClick={() => setMobileMenuOpen(false)}
                                className="block rounded-[var(--radius-pill)] px-3 py-2 text-sm text-slate-700 transition-colors duration-[var(--dur-short)] hover:bg-slate-50 hover:text-slate-900"
                            >
                                How it works
                            </a>
                            {hasApp && store?.app_download_url && (
                                <a
                                    href={store.app_download_url}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-2 rounded-[var(--radius-pill)] px-3 py-2 text-sm font-semibold text-primary transition-colors duration-[var(--dur-short)] hover:bg-slate-50"
                                >
                                    <Download
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                    <span>Download APK</span>
                                </a>
                            )}
                        </div>
                        <div className="flex flex-col gap-2 border-t border-slate-100 pt-3">
                            {isLoggedIn ? (
                                <Link
                                    href="/dashboard"
                                    className="w-full rounded-[var(--radius-pill)] bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="w-full rounded-[var(--radius-pill)] border border-slate-200 px-3 py-2 text-center text-sm font-medium text-slate-700"
                                    >
                                        Sign in
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="w-full rounded-[var(--radius-pill)] bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20"
                                    >
                                        Get started
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </header>

            <main className="flex-1">
                {/* ─── HERO: STAGE COMPOSITION ─── */}
                <section className="relative border-b border-slate-200/80 bg-white pt-16 pb-20 md:pt-24 md:pb-28">
                    {/* Subtle merchant-colored glow */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <div
                            className="absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl"
                            style={{
                                background:
                                    'var(--primary, var(--color-accent))',
                            }}
                        />
                    </div>

                    <div className="relative mx-auto max-w-[var(--container)] px-4 sm:px-6">
                        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                            {/* Headline & Actions (Columns 1-7) */}
                            <div className="lg:col-span-7">
                                <h1 className="mb-5 min-w-0 text-3xl leading-[1.05] font-medium tracking-tight [overflow-wrap:break-word] text-slate-900 sm:text-4xl md:text-[52px]">
                                    Instant digital services and verified
                                    identity access.
                                </h1>

                                <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                                    {storeDescription}
                                </p>

                                <div className="mb-10 flex w-full max-w-md flex-col gap-3">
                                    {isLoggedIn ? (
                                        <Link
                                            href="/dashboard"
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-opacity duration-[var(--dur-short)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-primary"
                                        >
                                            <span>Go to dashboard</span>
                                            <ArrowUpRight
                                                className="h-4 w-4 shrink-0"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    ) : (
                                        <div className="grid w-full grid-cols-2 gap-3">
                                            <Link
                                                href="/register"
                                                className="inline-flex w-full items-center justify-center gap-1.5 rounded-[var(--radius-pill)] bg-primary px-3 py-3 text-xs font-semibold whitespace-nowrap text-primary-foreground shadow-md shadow-primary/25 transition-opacity duration-[var(--dur-short)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-primary sm:px-6 sm:text-sm"
                                            >
                                                <span>Create account</span>
                                                <ArrowUpRight
                                                    className="hidden h-3.5 w-3.5 shrink-0 sm:block sm:h-4 sm:w-4"
                                                    aria-hidden="true"
                                                />
                                            </Link>
                                            <Link
                                                href="/login"
                                                className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-slate-200 bg-white px-3 py-3 text-xs font-medium whitespace-nowrap text-slate-800 transition-colors duration-[var(--dur-short)] hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-primary sm:px-5 sm:text-sm"
                                            >
                                                Sign in
                                            </Link>
                                        </div>
                                    )}

                                    {hasApp && store?.app_download_url && (
                                        <a
                                            href={store.app_download_url}
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-slate-800 shadow-sm transition-colors duration-[var(--dur-short)] hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-primary sm:text-sm"
                                        >
                                            <Download
                                                className="h-4 w-4 shrink-0 text-primary"
                                                aria-hidden="true"
                                            />
                                            <span>Download APK</span>
                                        </a>
                                    )}
                                </div>

                                {/* Operational Guarantees */}
                                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/80 pt-6 sm:grid sm:grid-cols-3 sm:gap-3">
                                    <div className="flex items-center gap-2 text-xs text-slate-600">
                                        <Check
                                            className="h-4 w-4 shrink-0 text-emerald-600"
                                            aria-hidden="true"
                                        />
                                        <span>Instant delivery</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-slate-600">
                                        <Check
                                            className="h-4 w-4 shrink-0 text-emerald-600"
                                            aria-hidden="true"
                                        />
                                        <span>Secured wallet</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-slate-600">
                                        <Check
                                            className="h-4 w-4 shrink-0 text-emerald-600"
                                            aria-hidden="true"
                                        />
                                        <span>No hidden fees</span>
                                    </div>
                                </div>
                            </div>

                            {/* Live Telemetry Stage (Columns 8-12) */}
                            <div className="lg:col-span-5">
                                <div className="overflow-hidden rounded-[var(--radius-card)] border border-slate-200/90 bg-white shadow-lg shadow-slate-200/40">
                                    {/* Panel Header */}
                                    <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-3 text-xs">
                                        <span className="font-medium text-slate-600">
                                            Platform telemetry
                                        </span>
                                        <span className="measured flex items-center gap-1.5 rounded border border-emerald-200/60 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
                                            routing: active
                                        </span>
                                    </div>

                                    {/* Telemetry Metrics */}
                                    <div className="space-y-4 p-5">
                                        <div className="rounded-[var(--radius-pill)] border border-primary/20 bg-primary/5 p-4">
                                            <div className="mb-1 text-xs font-medium text-slate-600">
                                                Account wallet balance
                                            </div>
                                            <div className="measured text-2xl font-bold text-slate-900">
                                                ₦ 14,850.00
                                            </div>
                                            <div className="measured mt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                                                <Check
                                                    className="h-3.5 w-3.5"
                                                    aria-hidden="true"
                                                />
                                                <span>Funded & active</span>
                                            </div>
                                        </div>

                                        {/* Instrument Readout Grid */}
                                        <div className="grid grid-cols-2 gap-2 text-xs">
                                            <div className="rounded-[var(--radius-pill)] border border-slate-100 bg-slate-50 p-3">
                                                <div className="font-medium text-slate-500">
                                                    Avg delivery
                                                </div>
                                                <div className="measured mt-0.5 text-base font-bold text-slate-900">
                                                    &lt; 3.0s
                                                </div>
                                            </div>
                                            <div className="rounded-[var(--radius-pill)] border border-slate-100 bg-slate-50 p-3">
                                                <div className="font-medium text-slate-500">
                                                    Verified uptime
                                                </div>
                                                <div className="measured mt-0.5 text-base font-bold text-slate-900">
                                                    99.9%
                                                </div>
                                            </div>
                                        </div>

                                        {/* Recent Transaction Ledger */}
                                        <div className="space-y-1.5 border-t border-slate-100 pt-2">
                                            <div className="flex items-center justify-between py-1 text-xs text-slate-600">
                                                <span className="font-medium">
                                                    Airtime: MTN ₦500
                                                </span>
                                                <span className="measured font-semibold text-emerald-700">
                                                    confirmed
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between py-1 text-xs text-slate-600">
                                                <span className="font-medium">
                                                    Data: Airtel 1GB
                                                </span>
                                                <span className="measured font-semibold text-emerald-700">
                                                    confirmed
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between py-1 text-xs text-slate-600">
                                                <span className="font-medium">
                                                    NIN verification
                                                </span>
                                                <span className="measured font-semibold text-primary">
                                                    verified
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── SYSTEM PERFORMANCE LEDGER ─── */}
                <section className="border-b border-slate-200/80 bg-slate-50/70 py-8">
                    <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
                        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-slate-200">
                            <div className="text-center md:px-4">
                                <div className="measured text-2xl font-bold text-slate-900 sm:text-3xl">
                                    &lt; 3s
                                </div>
                                <div className="mt-1 text-xs font-medium text-slate-500">
                                    Avg. delivery time
                                </div>
                            </div>
                            <div className="text-center md:px-4">
                                <div className="measured text-2xl font-bold text-slate-900 sm:text-3xl">
                                    99.9%
                                </div>
                                <div className="mt-1 text-xs font-medium text-slate-500">
                                    Platform uptime
                                </div>
                            </div>
                            <div className="text-center md:px-4">
                                <div className="measured text-2xl font-bold text-slate-900 sm:text-3xl">
                                    8+
                                </div>
                                <div className="mt-1 text-xs font-medium text-slate-500">
                                    Service categories
                                </div>
                            </div>
                            <div className="text-center md:px-4">
                                <div className="measured text-2xl font-bold text-slate-900 sm:text-3xl">
                                    24/7
                                </div>
                                <div className="mt-1 text-xs font-medium text-slate-500">
                                    System availability
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── PROVIDER RECOGNITION ─── */}
                <section className="border-b border-slate-200/80 bg-white py-6">
                    <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                            <span className="shrink-0 text-xs font-semibold text-slate-500">
                                Supported networks and service providers
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                                {providers.map((provider) => (
                                    <span
                                        key={provider}
                                        className="measured rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                                    >
                                        {provider}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── SERVICES SUITE ─── */}
                <section
                    id="services"
                    className="border-b border-slate-200/80 bg-white py-20 md:py-28"
                >
                    <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
                        <div className="mb-14 max-w-2xl">
                            <h2 className="mb-3 min-w-0 text-2xl font-medium tracking-tight [overflow-wrap:break-word] text-slate-900 sm:text-3xl md:text-4xl">
                                Direct telecom and verification catalog.
                            </h2>
                            <p className="text-base leading-relaxed text-slate-600">
                                Automated API connectivity with primary telecom
                                gateways and regulatory systems for real-time
                                order completion.
                            </p>
                        </div>

                        {/* Utilities & Telecoms Grid */}
                        <div className="mb-12 sm:mb-14">
                            <div className="mb-4 text-xs font-semibold text-slate-500">
                                Telecom utilities and vouchers
                            </div>
                            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                                <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-4 transition-colors duration-[var(--dur-short)] hover:border-slate-300 sm:p-5">
                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary sm:mb-4">
                                        <Smartphone
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3 className="mb-1 text-sm font-semibold text-slate-900">
                                        Airtime
                                    </h3>
                                    <p className="text-xs leading-relaxed text-slate-500">
                                        MTN, Airtel, GLO, and 9Mobile instant
                                        top-ups.
                                    </p>
                                </div>

                                <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-4 transition-colors duration-[var(--dur-short)] hover:border-slate-300 sm:p-5">
                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary sm:mb-4">
                                        <Wifi
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3 className="mb-1 text-sm font-semibold text-slate-900">
                                        Data bundles
                                    </h3>
                                    <p className="text-xs leading-relaxed text-slate-500">
                                        High-volume SME and direct data
                                        delivered automatically.
                                    </p>
                                </div>

                                <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-4 transition-colors duration-[var(--dur-short)] hover:border-slate-300 sm:p-5">
                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary sm:mb-4">
                                        <Tv
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3 className="mb-1 text-sm font-semibold text-slate-900">
                                        TV subscription
                                    </h3>
                                    <p className="text-xs leading-relaxed text-slate-500">
                                        DSTV, GOtv, and Startimes renewal with
                                        zero delay.
                                    </p>
                                </div>

                                <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-4 transition-colors duration-[var(--dur-short)] hover:border-slate-300 sm:p-5">
                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary sm:mb-4">
                                        <GraduationCap
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3 className="mb-1 text-sm font-semibold text-slate-900">
                                        Education pins
                                    </h3>
                                    <p className="text-xs leading-relaxed text-slate-500">
                                        WAEC, NECO, and JAMB validation tokens
                                        on demand.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Identity & Verification Grid */}
                        <div>
                            <div className="mb-4 text-xs font-semibold text-slate-500">
                                Identity verification and funding
                            </div>
                            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                                <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-4 transition-colors duration-[var(--dur-short)] hover:border-slate-300 sm:p-5">
                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary sm:mb-4">
                                        <FileBadge
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3 className="mb-1 text-sm font-semibold text-slate-900">
                                        NIN services
                                    </h3>
                                    <p className="text-xs leading-relaxed text-slate-500">
                                        Direct National Identity Number lookup
                                        and data confirmation.
                                    </p>
                                </div>

                                <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-4 transition-colors duration-[var(--dur-short)] hover:border-slate-300 sm:p-5">
                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary sm:mb-4">
                                        <ShieldCheck
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3 className="mb-1 text-sm font-semibold text-slate-900">
                                        BVN validation
                                    </h3>
                                    <p className="text-xs leading-relaxed text-slate-500">
                                        Real-time Bank Verification Number check
                                        across banking nodes.
                                    </p>
                                </div>

                                <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-4 transition-colors duration-[var(--dur-short)] hover:border-slate-300 sm:p-5">
                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary sm:mb-4">
                                        <Building2
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3 className="mb-1 text-sm font-semibold text-slate-900">
                                        CAC lookup
                                    </h3>
                                    <p className="text-xs leading-relaxed text-slate-500">
                                        Corporate Affairs Commission business
                                        name confirmation.
                                    </p>
                                </div>

                                <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-4 transition-colors duration-[var(--dur-short)] hover:border-slate-300 sm:p-5">
                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary sm:mb-4">
                                        <CreditCard
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h3 className="mb-1 text-sm font-semibold text-slate-900">
                                        Wallet funding
                                    </h3>
                                    <p className="text-xs leading-relaxed text-slate-500">
                                        Dedicated virtual accounts with instant
                                        settlement.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── INFRASTRUCTURE RELIABILITY (WHY US) ─── */}
                <section className="border-b border-slate-200/80 bg-slate-50/70 py-20 md:py-28">
                    <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
                        <div className="mb-12 max-w-2xl">
                            <h2 className="mb-3 min-w-0 text-2xl font-medium tracking-tight [overflow-wrap:break-word] text-slate-900 sm:text-3xl md:text-4xl">
                                Built for speed. Secured by design.
                            </h2>
                            <p className="text-base leading-relaxed text-slate-600">
                                We’ve engineered every layer of the platform for
                                reliability. Your funds are protected, your data
                                is encrypted, and our systems run around the
                                clock.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-6 shadow-sm">
                                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                                    <Zap
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                </div>
                                <h3 className="mb-2 text-base font-semibold text-slate-900">
                                    Lightning fast processing
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                                    Automated API routing completes transactions
                                    in under 3 seconds on average.
                                </p>
                            </div>

                            <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-6 shadow-sm">
                                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                                    <Lock
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                </div>
                                <h3 className="mb-2 text-base font-semibold text-slate-900">
                                    Bank-grade security
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                                    End-to-end encryption protects every
                                    transaction and identity record.
                                </p>
                            </div>

                            <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-6 shadow-sm">
                                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                                    <Clock
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                </div>
                                <h3 className="mb-2 text-base font-semibold text-slate-900">
                                    Always available
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                                    99.9% uptime with 24/7 automated monitoring
                                    and fail-overs.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── PROCESS WORKFLOW ─── */}
                <section
                    id="how-it-works"
                    className="border-b border-slate-200/80 bg-white py-20 md:py-28"
                >
                    <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
                        <div className="mb-12 max-w-2xl">
                            <h2 className="mb-3 min-w-0 text-2xl font-medium tracking-tight [overflow-wrap:break-word] text-slate-900 sm:text-3xl md:text-4xl">
                                Start in minutes, not days.
                            </h2>
                            <p className="text-base leading-relaxed text-slate-600">
                                No complicated onboarding. Create an account,
                                fund your wallet, and start transacting.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-slate-50/70 p-6">
                                <div className="measured mb-3 text-xs font-bold text-slate-400">
                                    01
                                </div>
                                <h3 className="mb-2 text-base font-semibold text-slate-900">
                                    Create an account
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                                    Sign up in under 60 seconds with just your
                                    email address. No paperwork required.
                                </p>
                            </div>

                            <div className="rounded-[var(--radius-card)] border border-slate-200/80 bg-slate-50/70 p-6">
                                <div className="measured mb-3 text-xs font-bold text-slate-400">
                                    02
                                </div>
                                <h3 className="mb-2 text-base font-semibold text-slate-900">
                                    Fund your wallet
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                                    Get a unique virtual account number.
                                    Transfer any amount and your balance updates
                                    instantly.
                                </p>
                            </div>

                            <div className="rounded-[var(--radius-card)] border border-primary/30 bg-primary/5 p-6 shadow-sm">
                                <div className="measured mb-3 text-xs font-bold text-primary">
                                    03
                                </div>
                                <h3 className="mb-2 text-base font-semibold text-slate-900">
                                    Start transacting
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                                    Buy airtime, data, pay bills, or run
                                    identity checks, all from one clean
                                    dashboard.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── CUSTOMER TESTIMONIALS ─── */}
                <section className="border-b border-slate-200/80 bg-slate-50/70 py-20 md:py-28">
                    <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
                        <div className="mb-12 max-w-2xl">
                            <h2 className="mb-3 min-w-0 text-2xl font-medium tracking-tight [overflow-wrap:break-word] text-slate-900 sm:text-3xl md:text-4xl">
                                Feedback from active accounts.
                            </h2>
                            <p className="text-base leading-relaxed text-slate-600">
                                Verified experiences across daily personal and
                                business operations.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <TestimonialCard
                                quote="“I fund my wallet once and handle airtime, data, and TV from one screen. Incredibly fast.”"
                                name="Fatima A."
                                role="Business Owner"
                            />
                            <TestimonialCard
                                quote="“The NIN verification was done in seconds. I was skeptical at first but this platform genuinely delivers.”"
                                name="Emeka O."
                                role="Freelancer"
                            />
                            <TestimonialCard
                                quote="“Finally a service with zero excuses. My data subscription renews instantly every time.”"
                                name="Aisha M."
                                role="Student"
                            />
                        </div>
                    </div>
                </section>

                {/* ─── CALL TO ACTION BANNER ─── */}
                <section className="bg-white py-16 md:py-24">
                    <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
                        <div className="mx-auto max-w-3xl rounded-[var(--radius-card)] bg-slate-900 p-8 text-center shadow-xl sm:p-12 md:p-16">
                            <h2 className="mb-4 min-w-0 text-2xl font-medium tracking-tight [overflow-wrap:break-word] text-white sm:text-3xl md:text-4xl">
                                Ready to get started?
                            </h2>
                            <p className="mx-auto mb-8 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                                Join {storeName} today. Create your free account
                                and start making instant transactions in under 5
                                minutes.
                            </p>
                            <div className="flex flex-col justify-center gap-3 sm:flex-row">
                                {isLoggedIn ? (
                                    <Link
                                        href="/dashboard"
                                        className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/30 transition-opacity duration-[var(--dur-short)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-primary"
                                    >
                                        <span>Go to dashboard</span>
                                        <ArrowUpRight
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href="/register"
                                            className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/30 transition-opacity duration-[var(--dur-short)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-primary"
                                        >
                                            <span>Create free account</span>
                                            <ArrowUpRight
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                        <Link
                                            href="/login"
                                            className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-medium text-slate-200 transition-colors duration-[var(--dur-short)] hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-primary"
                                        >
                                            Already have an account?
                                        </Link>
                                    </>
                                )}
                                {hasApp && store?.app_download_url && (
                                    <a
                                        href={store.app_download_url}
                                        className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-slate-700 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-white transition-colors duration-[var(--dur-short)] hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-primary"
                                    >
                                        <Download
                                            className="h-4 w-4 text-primary"
                                            aria-hidden="true"
                                        />
                                        <span>Download APK</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* ─── FOOTER ─── */}
            <footer className="border-t border-slate-200/80 bg-slate-50 py-12 text-xs">
                <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6">
                    <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-12">
                        {/* Store Info (Cols 1-5) */}
                        <div className="space-y-3 md:col-span-5">
                            <div className="flex items-center gap-2.5">
                                {store?.logo_url ? (
                                    <img
                                        src={store.logo_url}
                                        alt={storeName}
                                        className="h-7 max-w-[140px] object-contain"
                                    />
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
                                            {storeInitial}
                                        </div>
                                        <span className="text-sm font-semibold text-slate-900">
                                            {storeName}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <p className="max-w-sm leading-relaxed text-slate-600">
                                {storeDescription}
                            </p>

                            <div className="flex flex-wrap gap-4 pt-1">
                                {store?.social_instagram && (
                                    <a
                                        href={`https://instagram.com/${store.social_instagram}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-slate-500 transition-colors duration-[var(--dur-short)] hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-primary"
                                    >
                                        Instagram
                                    </a>
                                )}
                                {store?.social_facebook && (
                                    <a
                                        href={store.social_facebook}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-slate-500 transition-colors duration-[var(--dur-short)] hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-primary"
                                    >
                                        Facebook
                                    </a>
                                )}
                                {store?.social_whatsapp && (
                                    <a
                                        href={`https://wa.me/${store.social_whatsapp}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-slate-500 transition-colors duration-[var(--dur-short)] hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-primary"
                                    >
                                        WhatsApp
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Navigation Links (Cols 6-8) */}
                        <div className="space-y-2.5 md:col-span-3">
                            <div className="font-semibold text-slate-900">
                                Platform
                            </div>
                            <ul className="space-y-2 text-slate-600">
                                <li>
                                    <a
                                        href="#services"
                                        className="transition-colors duration-[var(--dur-short)] hover:text-slate-900"
                                    >
                                        Services
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#how-it-works"
                                        className="transition-colors duration-[var(--dur-short)] hover:text-slate-900"
                                    >
                                        How it works
                                    </a>
                                </li>
                                <li>
                                    <Link
                                        href="/register"
                                        className="transition-colors duration-[var(--dur-short)] hover:text-slate-900"
                                    >
                                        Register
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/login"
                                        className="transition-colors duration-[var(--dur-short)] hover:text-slate-900"
                                    >
                                        Sign in
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Contact & Legal (Cols 9-12) */}
                        <div className="space-y-2.5 md:col-span-4">
                            <div className="font-semibold text-slate-900">
                                Contact and legal
                            </div>
                            <ul className="space-y-2 text-slate-600">
                                {store?.contact_email && (
                                    <li>
                                        <a
                                            href={`mailto:${store.contact_email}`}
                                            className="transition-colors duration-[var(--dur-short)] hover:text-slate-900"
                                        >
                                            {store.contact_email}
                                        </a>
                                    </li>
                                )}
                                {store?.contact_phone && (
                                    <li>
                                        <span>{store.contact_phone}</span>
                                    </li>
                                )}
                                <li>
                                    <Link
                                        href="/privacy-policy"
                                        className="transition-colors duration-[var(--dur-short)] hover:text-slate-900"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="transition-colors duration-[var(--dur-short)] hover:text-slate-900"
                                    >
                                        Terms of Service
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-slate-500 sm:flex-row">
                        <p>
                            &copy; {new Date().getFullYear()} {storeName}. All
                            rights reserved.
                        </p>
                        <p>
                            Powered by{' '}
                            <a
                                href="https://affanhub.com"
                                className="font-medium text-slate-700 transition-colors duration-[var(--dur-short)] hover:text-slate-900"
                            >
                                AffanHub
                            </a>
                        </p>
                    </div>
                </div>
            </footer>

            {/* ─── WHATSAPP FLOATING TRIGGER ─── */}
            {store?.whatsapp_chat_enabled && store?.whatsapp_chat_phone && (
                <a
                    href={`https://wa.me/${store.whatsapp_chat_phone}?text=${encodeURIComponent(store.whatsapp_chat_message || 'Hello, I have a question.')}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat with us on WhatsApp"
                    className="fixed right-6 bottom-6 z-[var(--z-sticky)] flex items-center justify-center rounded-full bg-[var(--color-wa)] p-3.5 text-white transition-opacity duration-[var(--dur-short)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-primary active:opacity-80 motion-reduce:transition-none"
                >
                    <svg
                        className="h-6 w-6 fill-white"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.02 14.12 1.002 11.5 1.002c-5.442 0-9.87 4.372-9.874 9.802-.001 1.769.471 3.498 1.362 5.031L2.002 21.5l5.727-1.492zm11.233-5.918c-.3-.15-1.771-.875-2.046-.975-.276-.1-.477-.15-.677.15-.2.3-.777.975-.951 1.175-.175.2-.35.225-.65.075-3.04-1.522-4.14-2.522-4.9-3.825-.2-.35-.022-.538.127-.687.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.677-1.625-.926-2.225-.244-.589-.493-.51-.677-.52l-.578-.01c-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.105 3.213 5.098 4.5 1.205.52 2.146.83 2.875 1.06.73.23 1.396.197 1.92.12.584-.087 1.771-.725 2.021-1.425.25-.7.25-1.3 1.75-1.425-.075-.125-.375-.275-.675-.425z" />
                    </svg>
                </a>
            )}
        </div>
    );
}

function TestimonialCard({
    quote,
    name,
    role,
}: {
    quote: string;
    name: string;
    role: string;
}) {
    return (
        <div className="flex flex-col justify-between rounded-[var(--radius-card)] border border-slate-200/80 bg-white p-6 shadow-sm">
            <p className="mb-6 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {quote}
            </p>
            <div className="border-t border-slate-100 pt-4">
                <div className="text-xs font-semibold text-slate-900">
                    {name}
                </div>
                <div className="text-[11px] text-slate-500">{role}</div>
            </div>
        </div>
    );
}
