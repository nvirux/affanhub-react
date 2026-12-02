import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import './Default.css';

interface StoreData {
    name?: string;
    description?: string;
    contact_email?: string;
    contact_phone?: string;
    contact_phone_2?: string;
    whatsapp_chat_phone?: string;
    social_whatsapp?: string;
    social_instagram?: string;
    social_facebook?: string;
    logo_url?: string | null;
    primary_color?: string;
    landing_page_template?: string;
    has_mobile_app?: boolean;
    app_download_url?: string | null;
    [key: string]: any;
}

interface PageProps {
    store?: StoreData;
    auth?: {
        user?: {
            id: number;
            name: string;
            email: string;
            [key: string]: any;
        } | null;
    };
    [key: string]: any;
}

export default function DefaultTheme() {
    const { store, auth } = usePage<PageProps>().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const storeName = store?.name || 'Your Store';
    const storeLogo = store?.logo_url;
    const storeDesc =
        store?.description ||
        'The smartest way to handle your digital payments, virtual accounts, and corporate onboarding.';

    // Normalizing dynamic contact numbers from store settings (no hardcoded credentials)
    const rawWhatsapp =
        store?.whatsapp_chat_phone || store?.contact_phone || '';
    const whatsappNum = rawWhatsapp.replace(/\D/g, '');
    const whatsappDisplay = whatsappNum
        ? whatsappNum.startsWith('234')
            ? '0' + whatsappNum.slice(3)
            : whatsappNum.startsWith('0')
              ? whatsappNum
              : '0' + whatsappNum
        : null;

    const contactPhone1 = store?.contact_phone || null;
    const contactPhone2 = store?.contact_phone_2 || null;
    const contactEmail = store?.contact_email || null;
    const whatsappGroup = store?.social_whatsapp || null;
    const currentYear = new Date().getFullYear();
    const isLoggedIn = !!auth?.user;
    const hasApp = Boolean(store?.has_mobile_app && store?.app_download_url);

    return (
        <div className="theme-yushpay min-h-screen bg-white font-sans text-slate-600 antialiased selection:bg-primary selection:text-white">
            <Head title={`${storeName} - Your Ultimate Financial Hub`}>
                <meta
                    name="theme-color"
                    content={store?.primary_color || '#0A4D8C'}
                />
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=dm-sans:400,500,700|sora:400,600,700,800"
                    rel="stylesheet"
                />
            </Head>

            {/* Navigation */}
            <nav className="fixed z-50 w-full border-b border-slate-100 bg-white/90 backdrop-blur-md transition-all duration-300">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-20 items-center justify-between">
                        {/* Logo & Store Name */}
                        <Link
                            href="/"
                            className="group flex items-center gap-3"
                        >
                            {storeLogo ? (
                                <img
                                    src={storeLogo}
                                    alt={`${storeName} Logo`}
                                    className="h-10 w-10 rounded-xl border border-slate-100 bg-white object-contain p-1 shadow-lg shadow-primary/30"
                                />
                            ) : (
                                <div className="font-sora flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white shadow-lg shadow-primary/30 transition-transform group-hover:scale-105">
                                    {storeName.charAt(0).toUpperCase()}
                                </div>
                            )}
                            <span className="font-sora text-2xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-primary">
                                {storeName}
                            </span>
                        </Link>

                        {/* Desktop Links */}
                        <div className="hidden items-center gap-8 font-medium md:flex">
                            <a
                                href="#features"
                                className="text-slate-500 transition hover:text-primary"
                            >
                                Features
                            </a>
                            <a
                                href="#how-it-works"
                                className="text-slate-500 transition hover:text-primary"
                            >
                                How it Works
                            </a>
                            <a
                                href="#contact"
                                className="text-slate-500 transition hover:text-primary"
                            >
                                Contact
                            </a>
                            {hasApp && store?.app_download_url && (
                                <a
                                    href={store.app_download_url}
                                    className="hover:text-primary-600 flex cursor-pointer items-center gap-1 font-bold text-primary transition"
                                >
                                    <svg
                                        className="h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                        />
                                    </svg>
                                    Download APK
                                </a>
                            )}
                        </div>

                        {/* Auth Buttons */}
                        <div className="hidden items-center gap-4 md:flex">
                            {isLoggedIn ? (
                                <Link
                                    href="/dashboard"
                                    className="hover:bg-primary-600 rounded-lg bg-primary px-5 py-2.5 font-medium text-white shadow-lg shadow-primary/25 transition"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="font-medium text-slate-600 transition hover:text-primary"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="hover:bg-primary-600 rounded-lg bg-primary px-5 py-2.5 font-medium text-white shadow-lg shadow-primary/25 transition"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="flex items-center gap-2 md:hidden">
                            <button
                                type="button"
                                onClick={() =>
                                    setMobileMenuOpen(!mobileMenuOpen)
                                }
                                className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
                                aria-label="Toggle navigation"
                            >
                                {mobileMenuOpen ? (
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                ) : (
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Drawer */}
                    {mobileMenuOpen && (
                        <div className="flex flex-col gap-3 border-t border-slate-100 py-4 font-medium md:hidden">
                            <a
                                href="#features"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-2 py-2 text-slate-600 transition hover:text-primary"
                            >
                                Features
                            </a>
                            <a
                                href="#how-it-works"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-2 py-2 text-slate-600 transition hover:text-primary"
                            >
                                How it Works
                            </a>
                            <a
                                href="#contact"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-2 py-2 text-slate-600 transition hover:text-primary"
                            >
                                Contact
                            </a>
                            {hasApp && store?.app_download_url && (
                                <a
                                    href={store.app_download_url}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex cursor-pointer items-center gap-2 px-2 py-2 font-bold text-primary"
                                >
                                    <svg
                                        className="h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                        />
                                    </svg>
                                    Download APK
                                </a>
                            )}
                            <div className="flex flex-col gap-2 border-t border-slate-100 pt-2">
                                {isLoggedIn ? (
                                    <Link
                                        href="/dashboard"
                                        className="w-full rounded-lg bg-primary py-2.5 text-center font-medium text-white shadow-md shadow-primary/25"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            className="w-full rounded-lg border border-slate-200 py-2.5 text-center font-medium text-slate-700"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="w-full rounded-lg bg-primary py-2.5 text-center font-medium text-white shadow-md shadow-primary/25"
                                        >
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative overflow-hidden bg-slate-50 pt-32 pb-20 lg:pt-48 lg:pb-32">
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Background decorative shapes */}
                    <div className="pointer-events-none absolute top-10 right-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
                    <div className="pointer-events-none absolute bottom-10 left-10 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

                    <div className="relative z-10 grid items-center gap-12 lg:grid-cols-2">
                        {/* Left text */}
                        <div className="text-center lg:text-left">
                            <h1 className="font-sora mb-6 text-5xl leading-tight font-extrabold tracking-tight text-slate-900 lg:text-6xl xl:text-7xl">
                                The ultimate{' '}
                                <span className="gradient-primary-text">
                                    financial hub
                                </span>
                            </h1>
                            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-slate-600 lg:mx-0">
                                Seamlessly manage data &amp; airtime top-ups,
                                utility bills, bulk SMS, exam pins, and identity
                                verification—all in one powerful platform.
                            </p>
                            <div className="mx-auto flex w-full max-w-md flex-col gap-3 lg:mx-0">
                                {isLoggedIn ? (
                                    <Link
                                        href="/dashboard"
                                        className="hover:bg-primary-600 flex w-full transform items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-xl shadow-primary/30 transition hover:-translate-y-0.5 sm:py-4 sm:text-lg"
                                    >
                                        <span>Go to Dashboard</span>
                                        <svg
                                            className="h-5 w-5 shrink-0"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M13 7l5 5m0 0l-5 5m5-5H6"
                                            />
                                        </svg>
                                    </Link>
                                ) : (
                                    <div className="grid w-full grid-cols-2 gap-3 sm:gap-4">
                                        <Link
                                            href="/register"
                                            className="hover:bg-primary-600 flex w-full transform items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-3.5 text-sm font-semibold whitespace-nowrap text-white shadow-xl shadow-primary/30 transition hover:-translate-y-0.5 sm:gap-2 sm:px-6 sm:py-4 sm:text-base"
                                        >
                                            <span>Create Account</span>
                                            <svg
                                                className="hidden h-4 w-4 shrink-0 sm:block"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                                                />
                                            </svg>
                                        </Link>
                                        <Link
                                            href="/login"
                                            className="flex w-full transform items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-3.5 text-sm font-semibold whitespace-nowrap text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md sm:px-6 sm:py-4 sm:text-base"
                                        >
                                            Sign In
                                        </Link>
                                    </div>
                                )}

                                {hasApp && store?.app_download_url && (
                                    <a
                                        href={store.app_download_url}
                                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:shadow-md sm:text-base"
                                    >
                                        <svg
                                            className="h-5 w-5 shrink-0 text-primary"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                            />
                                        </svg>
                                        <span>Download APK</span>
                                    </a>
                                )}
                            </div>

                            <div className="mt-10 flex items-center justify-center gap-4 text-sm text-slate-500 lg:justify-start">
                                <div className="flex -space-x-2">
                                    {/* User 1 */}
                                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-blue-100 text-blue-500">
                                        <svg
                                            className="mt-1.5 h-6 w-6"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                    {/* User 2 */}
                                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-rose-100 text-rose-500">
                                        <svg
                                            className="mt-1.5 h-6 w-6"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                    {/* User 3 */}
                                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-amber-100 text-amber-500">
                                        <svg
                                            className="mt-1.5 h-6 w-6"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-xs font-bold text-slate-600 shadow-sm">
                                        +10k
                                    </div>
                                </div>
                                <p>Trusted by merchants nationwide</p>
                            </div>
                        </div>

                        {/* Right Mockup */}
                        <div className="relative hidden lg:block">
                            <div className="from-primary-100 pointer-events-none absolute inset-0 scale-105 rotate-3 transform rounded-3xl bg-gradient-to-tr to-white" />
                            <div className="relative rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl">
                                {/* Fake App Dashboard UI */}
                                <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                                            <svg
                                                className="h-5 w-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-slate-900">
                                                John Doe Ent.
                                            </div>
                                            <div className="text-xs text-slate-500">
                                                Verified Merchant
                                            </div>
                                        </div>
                                    </div>
                                    <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                        Active
                                    </div>
                                </div>

                                <div className="relative mb-6 overflow-hidden rounded-2xl bg-slate-900 p-6 text-white">
                                    <div className="absolute top-0 right-0 -mt-8 -mr-8 h-32 w-32 rounded-full bg-primary opacity-50 blur-2xl" />
                                    <div className="mb-1 text-sm text-slate-300">
                                        Available Balance
                                    </div>
                                    <div className="font-sora mb-4 text-3xl font-bold">
                                        ₦2,450,000.00
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="hover:bg-primary-600 flex-1 cursor-pointer rounded-lg bg-primary py-2 text-sm font-medium transition">
                                            Fund Wallet
                                        </button>
                                        <button className="flex-1 cursor-pointer rounded-lg bg-slate-800 py-2 text-sm font-medium transition hover:bg-slate-700">
                                            Transfer
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="cursor-pointer rounded-xl border border-slate-100 p-4 transition hover:shadow-md">
                                        <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                                            <svg
                                                className="h-4 w-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M13 10V3L4 14h7v7l9-11h-7z"
                                                />
                                            </svg>
                                        </div>
                                        <div className="text-sm font-bold text-slate-900">
                                            Buy Airtime
                                        </div>
                                    </div>
                                    <div className="cursor-pointer rounded-xl border border-slate-100 p-4 transition hover:shadow-md">
                                        <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                            <svg
                                                className="h-4 w-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                                                />
                                            </svg>
                                        </div>
                                        <div className="text-sm font-bold text-slate-900">
                                            Buy Data
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Stats Section */}
            <section className="border-b border-slate-100 bg-white py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 gap-8 divide-x divide-slate-100 text-center md:grid-cols-4">
                        <div>
                            <div className="font-sora mb-2 text-4xl font-extrabold text-slate-900">
                                99.9%
                            </div>
                            <div className="font-medium text-slate-500">
                                Uptime Guarantee
                            </div>
                        </div>
                        <div>
                            <div className="font-sora mb-2 text-4xl font-extrabold text-slate-900">
                                2M+
                            </div>
                            <div className="font-medium text-slate-500">
                                Transactions Processed
                            </div>
                        </div>
                        <div>
                            <div className="font-sora mb-2 text-4xl font-extrabold text-slate-900">
                                &lt;1s
                            </div>
                            <div className="font-medium text-slate-500">
                                Average API Latency
                            </div>
                        </div>
                        <div>
                            <div className="font-sora mb-2 text-4xl font-extrabold text-slate-900">
                                24/7
                            </div>
                            <div className="font-medium text-slate-500">
                                Customer Support
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section
                id="how-it-works"
                className="scroll-mt-20 bg-slate-50 py-16 md:py-24"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 px-4 text-center md:mb-16">
                        <h2 className="font-sora mb-4 text-3xl font-bold text-slate-900 sm:mb-6 sm:text-4xl md:text-5xl">
                            Start transacting in minutes
                        </h2>
                        <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg md:text-xl">
                            We&apos;ve streamlined the process so you can focus
                            on what matters: growing your business and managing
                            your finances.
                        </p>
                    </div>

                    <div className="relative grid gap-12 md:grid-cols-3">
                        {/* Connecting line */}
                        <div className="gradient-step-line absolute top-12 right-[15%] left-[15%] hidden h-0.5 md:block" />

                        {/* Step 1 */}
                        <div className="relative text-center">
                            <div className="relative z-10 mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-slate-50 bg-white shadow-xl">
                                <div className="bg-primary-50 font-sora flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-primary">
                                    1
                                </div>
                            </div>
                            <h3 className="font-sora mb-3 text-xl font-bold text-slate-900">
                                Create an Account
                            </h3>
                            <p className="text-slate-600">
                                Sign up in seconds. All you need is your basic
                                information to get started on {storeName}.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="relative text-center">
                            <div className="relative z-10 mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-slate-50 bg-white shadow-xl">
                                <div className="bg-primary-50 font-sora flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-primary">
                                    2
                                </div>
                            </div>
                            <h3 className="font-sora mb-3 text-xl font-bold text-slate-900">
                                Verify Identity
                            </h3>
                            <p className="text-slate-600">
                                Complete our automated KYC process securely
                                using your BVN or NIN for full platform access.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="relative text-center">
                            <div className="relative z-10 mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-slate-50 bg-white shadow-xl">
                                <div className="bg-primary-50 font-sora flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-primary">
                                    3
                                </div>
                            </div>
                            <h3 className="font-sora mb-3 text-xl font-bold text-slate-900">
                                Start Transacting
                            </h3>
                            <p className="text-slate-600">
                                Fund your wallet via your dedicated virtual
                                account and instantly pay bills or purchase VTU.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section
                id="features"
                className="relative z-10 scroll-mt-20 border-t border-slate-200/60 bg-slate-50 py-16 md:py-24"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 px-4 text-center md:mb-16">
                        <h2 className="font-sora mb-4 text-3xl font-bold text-slate-900 sm:mb-6 sm:text-4xl md:text-5xl">
                            Everything you need, in one place
                        </h2>
                        <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg md:text-xl">
                            We provide a comprehensive suite of digital services
                            designed to make your daily transactions fast,
                            secure, and incredibly rewarding.
                        </p>
                    </div>

                    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-8">
                        {/* Feature 1: Airtime & Data */}
                        <div className="flex transform flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-100/50 transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8">
                            <div>
                                <div className="bg-primary-50 mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-primary sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                                    <svg
                                        className="h-5 w-5 sm:h-7 sm:w-7"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-sora mb-1.5 text-base font-bold text-slate-900 sm:mb-3 sm:text-xl md:text-2xl">
                                    Airtime &amp; Data
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm md:text-base">
                                    Instant top-ups for MTN, Glo, Airtel, and
                                    9mobile. Enjoy ultra-fast delivery and
                                    highly discounted rates on all data bundles.
                                </p>
                            </div>
                        </div>

                        {/* Feature 2: Utilities */}
                        <div className="flex transform flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-100/50 transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8">
                            <div>
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-500 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                                    <svg
                                        className="h-5 w-5 sm:h-7 sm:w-7"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M13 10V3L4 14h7v7l9-11h-7z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-sora mb-1.5 text-base font-bold text-slate-900 sm:mb-3 sm:text-xl md:text-2xl">
                                    Cable &amp; Electricity
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm md:text-base">
                                    Pay IKEDC, EKEDC, KEDCO bills and subscribe
                                    to DSTV, GOTV, and StarTimes instantly.
                                    Never miss a moment or stay in the dark.
                                </p>
                            </div>
                        </div>

                        {/* Feature 3: Bulk SMS */}
                        <div className="flex transform flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-100/50 transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8">
                            <div>
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                                    <svg
                                        className="h-5 w-5 sm:h-7 sm:w-7"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-sora mb-1.5 text-base font-bold text-slate-900 sm:mb-3 sm:text-xl md:text-2xl">
                                    Bulk SMS Service
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm md:text-base">
                                    Reach thousands instantly. Send customized
                                    SMS with your own dedicated Sender ID.
                                    Includes robust DND bypass support.
                                </p>
                            </div>
                        </div>

                        {/* Feature 4: Airtime to Cash */}
                        <div className="flex transform flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-100/50 transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8">
                            <div>
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-500 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                                    <svg
                                        className="h-5 w-5 sm:h-7 sm:w-7"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-sora mb-1.5 text-base font-bold text-slate-900 sm:mb-3 sm:text-xl md:text-2xl">
                                    Airtime to Cash
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm md:text-base">
                                    Made a mistake while recharging? Easily
                                    convert your excess airtime back into real
                                    cash deposited straight into your wallet.
                                </p>
                            </div>
                        </div>

                        {/* Feature 5: Exam Pins */}
                        <div className="flex transform flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-100/50 transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8">
                            <div>
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-500 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                                    <svg
                                        className="h-5 w-5 sm:h-7 sm:w-7"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-sora mb-1.5 text-base font-bold text-slate-900 sm:mb-3 sm:text-xl md:text-2xl">
                                    Exam Pins
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm md:text-base">
                                    Instantly generate valid result checker pins
                                    and registration tokens for WAEC, NECO,
                                    NABTEB, and JAMB.
                                </p>
                            </div>
                        </div>

                        {/* Feature 6: KYC & Identity */}
                        <div className="flex transform flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-100/50 transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8">
                            <div>
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                                    <svg
                                        className="h-5 w-5 sm:h-7 sm:w-7"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-sora mb-1.5 text-base font-bold text-slate-900 sm:mb-3 sm:text-xl md:text-2xl">
                                    Identity &amp; KYC
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm md:text-base">
                                    Robust BVN and NIN verification systems
                                    ensuring absolute compliance, account
                                    security, and trust for all platform users.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section
                id="contact"
                className="relative scroll-mt-20 overflow-hidden bg-slate-50 py-16 md:py-24"
            >
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 px-4 text-center md:mb-16">
                        <h2 className="font-sora mb-4 text-3xl font-bold text-slate-900 sm:mb-6 sm:text-4xl md:text-5xl">
                            Connect with us
                        </h2>
                        <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg md:text-xl">
                            Have questions or need support? Reach out to us
                            through our direct communication channels.
                        </p>
                    </div>

                    {/* Contact Channels Grid */}
                    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4 lg:gap-8">
                        {/* WhatsApp Support */}
                        <div className="flex min-w-0 transform flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-100/50 transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8">
                            <div>
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                                    <svg
                                        className="h-5 w-5 sm:h-7 sm:w-7"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.456L0 24zm5.835-4.117c1.62.962 3.2 1.488 4.916 1.489 5.482.002 9.943-4.461 9.945-9.947.002-2.657-1.026-5.155-2.897-7.029C16.086 2.522 13.593 1.49 10.932 1.49c-5.485 0-9.946 4.463-9.948 9.949-.001 1.83.499 3.619 1.447 5.233l-1.01 3.687 3.836-.989z" />
                                    </svg>
                                </div>
                                <h3 className="font-sora mb-1.5 text-base font-bold text-slate-900 sm:mb-3 sm:text-xl md:text-2xl">
                                    WhatsApp Support
                                </h3>
                                <p className="mb-4 text-xs leading-relaxed text-slate-500 sm:mb-6 sm:text-sm">
                                    Chat directly with our support team for
                                    quick resolution of transaction-related
                                    issues or account queries.
                                </p>
                            </div>
                            {whatsappNum ? (
                                <a
                                    href={`https://wa.me/${whatsappNum}?text=${encodeURIComponent(store?.whatsapp_chat_message || 'Hello, I need assistance.')}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex w-full items-center justify-center gap-2 truncate rounded-xl bg-emerald-500 px-2 py-2.5 text-center text-xs font-bold text-white transition hover:bg-emerald-600 sm:py-3 sm:text-sm"
                                >
                                    Message {whatsappDisplay || whatsappNum}
                                </a>
                            ) : (
                                <span className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 px-2 py-2.5 text-center text-xs font-bold text-slate-400 sm:py-3 sm:text-sm">
                                    Chat Unavailable
                                </span>
                            )}
                        </div>

                        {/* Phone Support */}
                        <div className="flex min-w-0 transform flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-100/50 transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8">
                            <div>
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                                    <svg
                                        className="h-5 w-5 sm:h-7 sm:w-7"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-sora mb-1.5 text-base font-bold text-slate-900 sm:mb-3 sm:text-xl md:text-2xl">
                                    Phone Support
                                </h3>
                                <p className="mb-4 text-xs leading-relaxed text-slate-500 sm:mb-6 sm:text-sm">
                                    Speak directly with a representative for
                                    immediate assistance. Support lines are
                                    active during work hours.
                                </p>
                            </div>
                            <div className="space-y-2">
                                {contactPhone1 && (
                                    <a
                                        href={`tel:${contactPhone1.replace(/\s+/g, '')}`}
                                        className="flex w-full items-center justify-center gap-2 truncate rounded-xl bg-blue-500 px-2 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-600 sm:py-3 sm:text-sm"
                                    >
                                        Call {contactPhone1}
                                    </a>
                                )}
                                {contactPhone2 && (
                                    <a
                                        href={`tel:${contactPhone2.replace(/\s+/g, '')}`}
                                        className="flex w-full items-center justify-center gap-2 truncate rounded-xl bg-slate-800 px-2 py-2.5 text-center text-xs font-bold text-white transition hover:bg-slate-900 sm:py-3 sm:text-sm"
                                    >
                                        Call {contactPhone2}
                                    </a>
                                )}
                                {!contactPhone1 && !contactPhone2 && (
                                    <span className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 px-2 py-2.5 text-center text-xs font-bold text-slate-400 sm:py-3 sm:text-sm">
                                        Support Lines Unavailable
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* WhatsApp Group */}
                        <div className="flex min-w-0 transform flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-100/50 transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8">
                            <div>
                                <div className="bg-primary-50 text-primary-600 mb-3 flex h-10 w-10 items-center justify-center rounded-xl sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                                    <svg
                                        className="h-5 w-5 sm:h-7 sm:w-7"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-sora mb-1.5 text-base font-bold text-slate-900 sm:mb-3 sm:text-xl md:text-2xl">
                                    WhatsApp Group
                                </h3>
                                <p className="mb-4 text-xs leading-relaxed text-slate-500 sm:mb-6 sm:text-sm">
                                    Join our official community group. Connect
                                    with other users, receive general updates,
                                    and access general help.
                                </p>
                            </div>
                            {whatsappGroup ? (
                                <a
                                    href={whatsappGroup}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:bg-primary-600 flex w-full items-center justify-center gap-2 truncate rounded-xl bg-primary px-2 py-2.5 text-center text-xs font-bold text-white transition sm:py-3 sm:text-sm"
                                >
                                    Join WhatsApp Group
                                </a>
                            ) : (
                                <span className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 px-2 py-2.5 text-center text-xs font-bold text-slate-400 sm:py-3 sm:text-sm">
                                    No Group Available
                                </span>
                            )}
                        </div>

                        {/* Email Support */}
                        <div className="flex min-w-0 transform flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-100/50 transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8">
                            <div>
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                                    <svg
                                        className="h-5 w-5 sm:h-7 sm:w-7"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-sora mb-1.5 text-base font-bold text-slate-900 sm:mb-3 sm:text-xl md:text-2xl">
                                    Email Support
                                </h3>
                                <p className="mb-4 text-xs leading-relaxed text-slate-500 sm:mb-6 sm:text-sm">
                                    Send us an email for corporate proposals,
                                    general inquiries, or detailed bug reports.
                                </p>
                            </div>
                            {contactEmail ? (
                                <a
                                    href={`mailto:${contactEmail}`}
                                    className="flex w-full items-center justify-center gap-2 truncate rounded-xl bg-blue-500 px-2 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-600 sm:py-3 sm:text-sm"
                                >
                                    {contactEmail}
                                </a>
                            ) : (
                                <span className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 px-2 py-2.5 text-center text-xs font-bold text-slate-400 sm:py-3 sm:text-sm">
                                    Email Unavailable
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative mt-12 overflow-hidden bg-primary py-24 lg:m-8 lg:rounded-[3rem]">
                <div className="gradient-primary-cta pointer-events-none absolute inset-0" />
                {/* Decorative circle */}
                <div className="pointer-events-none absolute top-0 right-0 -mt-32 -mr-32 h-[30rem] w-[30rem] rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute bottom-0 left-0 -mb-32 -ml-32 h-[30rem] w-[30rem] rounded-full bg-blue-900/20 blur-3xl" />

                <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                    <h2 className="font-sora mb-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
                        Ready to revolutionize your payments?
                    </h2>
                    <p className="text-primary-50 mb-12 text-xl font-medium md:text-2xl">
                        Join thousands of users who trust {storeName} for their
                        daily financial needs.
                    </p>
                    <div className="flex flex-col justify-center gap-4 sm:flex-row">
                        <Link
                            href="/register"
                            className="inline-flex transform items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-bold text-primary shadow-xl transition hover:-translate-y-1 hover:bg-slate-50 hover:shadow-2xl"
                        >
                            Start Your Journey Today
                            <svg
                                className="h-6 w-6 text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                                />
                            </svg>
                        </Link>
                        <a
                            href="#how-it-works"
                            className="bg-primary-700/50 hover:bg-primary-700 border-primary-400 inline-flex items-center justify-center gap-2 rounded-xl border px-8 py-4 text-lg font-bold text-white backdrop-blur-sm transition"
                        >
                            Learn More
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-slate-100 bg-white pt-20 pb-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-4">
                        <div className="col-span-1 md:col-span-2">
                            <div className="mb-6 flex items-center gap-3">
                                {storeLogo ? (
                                    <img
                                        src={storeLogo}
                                        alt={`${storeName} Logo`}
                                        className="h-10 w-10 rounded-xl border border-slate-100 bg-white object-contain p-1 shadow-md"
                                    />
                                ) : (
                                    <div className="font-sora flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white shadow-md">
                                        {storeName.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <span className="font-sora text-2xl font-bold text-slate-900">
                                    {storeName}
                                </span>
                            </div>
                            <p className="max-w-sm text-lg leading-relaxed text-slate-500">
                                {storeDesc}
                            </p>
                        </div>
                        <div>
                            <h4 className="mb-4 text-sm font-bold tracking-wider text-slate-900 uppercase">
                                Platform
                            </h4>
                            <ul className="space-y-3 text-slate-500">
                                <li>
                                    <a
                                        href="#features"
                                        className="transition hover:text-primary"
                                    >
                                        Features
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#how-it-works"
                                        className="transition hover:text-primary"
                                    >
                                        How it works
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#pricing"
                                        className="transition hover:text-primary"
                                    >
                                        Pricing
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-4 text-sm font-bold tracking-wider text-slate-900 uppercase">
                                Company
                            </h4>
                            <ul className="space-y-3 text-slate-500">
                                <li>
                                    <a
                                        href="#about"
                                        className="transition hover:text-primary"
                                    >
                                        About Us
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#contact"
                                        className="transition hover:text-primary"
                                    >
                                        Contact
                                    </a>
                                </li>
                                <li>
                                    <Link
                                        href="/privacy"
                                        className="transition hover:text-primary"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/delete-account"
                                        className="transition hover:text-primary"
                                    >
                                        Delete Account
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/terms"
                                        className="transition hover:text-primary"
                                    >
                                        Terms of Service
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 text-center md:flex-row md:text-left">
                        <div className="text-sm text-slate-400">
                            <p>
                                &copy; {currentYear} {storeName}. All rights
                                reserved.
                            </p>
                        </div>
                        <div className="flex gap-4">
                            {/* Twitter / X */}
                            <a
                                href={store?.social_instagram || '#'}
                                target="_blank"
                                rel="noreferrer"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition hover:bg-primary hover:text-white"
                                aria-label="Social Link"
                            >
                                <svg
                                    className="h-5 w-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                </svg>
                            </a>
                            {/* Facebook */}
                            <a
                                href={store?.social_facebook || '#'}
                                target="_blank"
                                rel="noreferrer"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition hover:bg-primary hover:text-white"
                                aria-label="Facebook Link"
                            >
                                <svg
                                    className="h-5 w-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
