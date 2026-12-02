<x-filament-panels::page>
    @php
        $store = \Filament\Facades\Filament::getTenant();
        $mainWallet = $store?->mainWallet();
        $profitWallet = $store?->profitWallet();
        $balance = (float) ($mainWallet?->balance ?? 0.00);
        $profitBalance = (float) ($profitWallet?->balance ?? 0.00);
        $virtualAccount = $store ? \App\Models\VirtualAccount::where('holder_type', get_class($store))->where('holder_id', $store->id)->first() : null;
        $transactions = $mainWallet?->transactions()->latest()->take(15)->get() ?? collect();
        $settlement = $store ? \App\Models\SettlementAccount::where('store_id', $store->id)->latest()->first() : null;
        $withdrawals = $store ? \App\Models\Withdrawal::where('store_id', $store->id)->latest()->take(15)->get() : collect();
    @endphp

    <style>
        .sw-wrap {
            font-family: inherit;
            display: flex;
            flex-direction: column;
            gap: 1.75rem;
            width: 100%;
        }

        /* CARDS (MATCHING BILLING & PRICING-RATES) */
        .sw-grid-2 {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
        }

        .sw-card {
            background-color: #ffffff;
            border: 1px solid rgba(0, 0, 0, 0.08);
            border-radius: 16px;
            padding: 1.75rem;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 1.25rem;
        }

        .dark .sw-card {
            background-color: #111827;
            border-color: rgba(255, 255, 255, 0.08);
        }

        .sw-panel {
            background-color: #ffffff;
            border: 1px solid rgba(0, 0, 0, 0.08);
            border-radius: 16px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
            overflow: hidden;
        }

        .dark .sw-panel {
            background-color: #111827;
            border-color: rgba(255, 255, 255, 0.08);
        }

        .sw-panel-header {
            padding: 1.25rem 1.5rem;
            border-bottom: 1px solid #f3f4f6;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }

        .dark .sw-panel-header {
            border-bottom-color: #1f2937;
        }

        .sw-amber-glow {
            position: absolute;
            right: -24px;
            top: -24px;
            width: 130px;
            height: 130px;
            border-radius: 50%;
            background-color: rgba(245, 158, 11, 0.1);
            filter: blur(22px);
            pointer-events: none;
        }

        .sw-eyebrow {
            font-size: 0.75rem;
            font-weight: 700;
            color: #888888;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin: 0;
        }

        .dark .sw-eyebrow {
            color: #9ca3af;
        }

        .sw-hero-amount {
            font-size: 2.125rem;
            font-weight: 800;
            color: #111111;
            letter-spacing: -0.02em;
            line-height: 1.1;
            font-variant-numeric: tabular-nums;
            margin: 0;
        }

        .dark .sw-hero-amount {
            color: #f9fafb;
        }

        .sw-num {
            font-variant-numeric: tabular-nums;
        }

        .sw-meta-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.875rem;
            gap: 0.75rem;
        }

        .sw-meta-label {
            color: #666666;
        }

        .dark .sw-meta-label {
            color: #9ca3af;
        }

        .sw-meta-value {
            font-weight: 700;
            color: #111111;
        }

        .dark .sw-meta-value {
            color: #f3f4f6;
        }

        /* SEGMENTED NAVIGATION TABS (MATCHING BILLING & PRICING-RATES) */
        .sw-segmented-tabs {
            display: inline-flex;
            flex-wrap: wrap;
            background-color: #f3f4f6;
            padding: 0.25rem;
            border-radius: 12px;
            align-items: center;
            gap: 0.25rem;
            width: fit-content;
            max-width: 100%;
        }

        .dark .sw-segmented-tabs {
            background-color: #1f2937;
        }

        .sw-tab-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1.125rem;
            border: none;
            border-radius: 8px;
            font-size: 0.875rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
            background-color: transparent;
            color: #4b5563;
            white-space: nowrap;
        }

        .dark .sw-tab-btn {
            color: #9ca3af;
        }

        .sw-tab-btn:hover:not(.active) {
            color: #111827;
        }

        .dark .sw-tab-btn:hover:not(.active) {
            color: #f3f4f6;
        }

        .sw-tab-btn.active {
            background-color: #ffffff;
            color: #d97706;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .dark .sw-tab-btn.active {
            background-color: #111827;
            color: #fbbf24;
        }

        /* BUTTONS */
        .sw-primary-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            border: none;
            background-color: #f59e0b;
            color: #ffffff;
            font-weight: 700;
            font-size: 0.875rem;
            padding: 0.75rem 1.25rem;
            border-radius: 12px;
            cursor: pointer;
            text-decoration: none;
            transition: background-color 0.2s ease, opacity 0.2s ease;
            box-shadow: 0 4px 6px rgba(245, 158, 11, 0.18);
            white-space: nowrap;
        }

        .sw-primary-btn:hover:not(:disabled) {
            background-color: #d97706;
            color: #ffffff;
        }

        .sw-primary-btn:disabled {
            opacity: 0.55;
            cursor: not-allowed;
        }

        .sw-dark-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            border: none;
            background-color: #111827;
            color: #ffffff;
            font-weight: 700;
            font-size: 0.875rem;
            padding: 0.75rem 1.25rem;
            border-radius: 12px;
            cursor: pointer;
            text-decoration: none;
            transition: background-color 0.2s ease;
            white-space: nowrap;
        }

        .sw-dark-btn:hover {
            background-color: #1f2937;
            color: #ffffff;
        }

        .dark .sw-dark-btn {
            background-color: #f59e0b;
            color: #ffffff;
        }

        .sw-secondary-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            border: 1px solid #d1d5db;
            background-color: #ffffff;
            color: #374151;
            font-weight: 600;
            font-size: 0.8125rem;
            padding: 0.625rem 1rem;
            border-radius: 10px;
            cursor: pointer;
            text-decoration: none;
            transition: all 0.15s ease;
            white-space: nowrap;
        }

        .sw-secondary-btn:hover {
            background-color: #f9fafb;
            border-color: #9ca3af;
        }

        .dark .sw-secondary-btn {
            background-color: #1f2937;
            border-color: #374151;
            color: #d1d5db;
        }

        /* BADGES & PILLS */
        .sw-status-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.375rem;
            padding: 0.125rem 0.625rem;
            border-radius: 9999px;
            font-size: 0.75rem;
            font-weight: 600;
            color: #065f46;
            background-color: #ecfdf5;
        }

        .dark .sw-status-pill {
            background-color: rgba(16, 185, 129, 0.15);
            color: #6ee7b7;
        }

        .sw-chip {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            padding: 0.1875rem 0.5rem;
            border-radius: 6px;
            font-size: 0.725rem;
            font-weight: 600;
            background-color: #f3f4f6;
            color: #374151;
        }

        .dark .sw-chip {
            background-color: #1f2937;
            color: #d1d5db;
        }

        .sw-chip-amber {
            background-color: #fef3c7;
            color: #b45309;
        }

        .dark .sw-chip-amber {
            background-color: rgba(245, 158, 11, 0.18);
            color: #fbbf24;
        }

        .sw-chip-green {
            background-color: #ecfdf5;
            color: #065f46;
        }

        .dark .sw-chip-green {
            background-color: rgba(16, 185, 129, 0.15);
            color: #6ee7b7;
        }

        .sw-chip-danger {
            background-color: #fef2f2;
            color: #991b1b;
        }

        .dark .sw-chip-danger {
            background-color: rgba(239, 68, 68, 0.18);
            color: #fca5a5;
        }

        /* SUB-TILES & VIRTUAL ACCOUNT */
        .sw-tile {
            padding: 1rem 1.25rem;
            border-radius: 12px;
            background-color: #f9fafb;
            border: 1px solid #f3f4f6;
        }

        .dark .sw-tile {
            background-color: #1f2937;
            border-color: #374151;
        }

        .sw-tile-amber {
            border-color: rgba(245, 158, 11, 0.35);
            background-color: #fffbeb;
        }

        .dark .sw-tile-amber {
            background-color: rgba(245, 158, 11, 0.08);
            border-color: rgba(245, 158, 11, 0.35);
        }

        /* INPUTS & PRESET CHIPS */
        .sw-input {
            width: 100%;
            padding: 0.625rem 0.875rem;
            font-size: 0.875rem;
            font-weight: 500;
            border: 1px solid #e5e7eb;
            border-radius: 10px;
            background-color: #f9fafb;
            color: #111827;
            box-sizing: border-box;
            outline: none;
            transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
        }

        .sw-input:focus {
            border-color: #f59e0b;
            box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.14);
            background-color: #ffffff;
        }

        .dark .sw-input {
            background-color: #1f2937;
            border-color: #374151;
            color: #f9fafb;
        }

        .dark .sw-input:focus {
            border-color: #f59e0b;
            background-color: #111827;
        }

        .sw-preset-btn {
            padding: 0.375rem 0.75rem;
            font-size: 0.75rem;
            font-weight: 600;
            border-radius: 8px;
            border: 1px solid #e5e7eb;
            background-color: #f9fafb;
            color: #4b5563;
            cursor: pointer;
            transition: all 0.15s ease;
        }

        .sw-preset-btn:hover {
            border-color: #f59e0b;
            color: #b45309;
            background-color: #fffbeb;
        }

        .dark .sw-preset-btn {
            background-color: #1f2937;
            border-color: #374151;
            color: #d1d5db;
        }

        .dark .sw-preset-btn:hover {
            border-color: #f59e0b;
            color: #fbbf24;
            background-color: rgba(245, 158, 11, 0.12);
        }

        /* RADIO OPTION CARDS FOR POLICY */
        .sw-policy-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
            gap: 0.75rem;
        }

        .sw-policy-option {
            border: 1.5px solid #e5e7eb;
            background-color: #ffffff;
            border-radius: 12px;
            padding: 1rem;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
            transition: all 0.15s ease;
            text-align: left;
        }

        .sw-policy-option.is-selected {
            border-color: #f59e0b;
            background-color: #fffbeb;
            box-shadow: 0 4px 10px rgba(245, 158, 11, 0.1);
        }

        .dark .sw-policy-option {
            background-color: #1f2937;
            border-color: #374151;
        }

        .dark .sw-policy-option.is-selected {
            border-color: #f59e0b;
            background-color: rgba(245, 158, 11, 0.1);
        }

        /* TABLES & RESPONSIVE MOBILE LIST */
        .sw-desktop-table-wrap {
            display: none;
            width: 100%;
            overflow-x: auto;
        }

        @media (min-width: 768px) {
            .sw-desktop-table-wrap {
                display: block;
            }
        }

        .sw-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            font-size: 0.875rem;
        }

        .sw-table th {
            padding: 0.875rem 1.25rem;
            background-color: #f9fafb;
            color: #6b7280;
            font-size: 0.725rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            border-bottom: 1px solid #e5e7eb;
            white-space: nowrap;
        }

        .dark .sw-table th {
            background-color: #182234;
            color: #9ca3af;
            border-bottom-color: #1f2937;
        }

        .sw-table td {
            padding: 0.875rem 1.25rem;
            border-bottom: 1px solid #f3f4f6;
            color: #374151;
            vertical-align: middle;
        }

        .dark .sw-table td {
            border-bottom-color: #1f2937;
            color: #d1d5db;
        }

        .sw-table tbody tr:hover td {
            background-color: #f9fafb;
        }

        .dark .sw-table tbody tr:hover td {
            background-color: rgba(31, 41, 55, 0.45);
        }

        .sw-table tbody tr:last-child td {
            border-bottom: none;
        }

        .sw-mobile-list {
            display: block;
        }

        @media (min-width: 768px) {
            .sw-mobile-list {
                display: none;
            }
        }

        .sw-mobile-item {
            padding: 1rem 1.25rem;
            border-bottom: 1px solid #f3f4f6;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .dark .sw-mobile-item {
            border-bottom-color: #1f2937;
        }

        .sw-mobile-item:last-child {
            border-bottom: none;
        }

        /* MODALS (MATCHING BILLING PAGE MODAL) */
        .sw-modal-overlay {
            position: fixed;
            inset: 0;
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1.25rem;
            background-color: rgba(15, 23, 42, 0.65);
            backdrop-filter: blur(6px);
        }

        .sw-modal-box {
            background-color: #ffffff;
            border-radius: 24px;
            max-width: 520px;
            width: 100%;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            overflow: hidden;
            border: 1px solid rgba(0, 0, 0, 0.08);
            display: flex;
            flex-direction: column;
        }

        .dark .sw-modal-box {
            background-color: #111827;
            border-color: rgba(255, 255, 255, 0.1);
        }

        .sw-modal-header {
            padding: 1.5rem 1.75rem;
            border-bottom: 1px solid #f3f4f6;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background-color: #fcfcfc;
        }

        .dark .sw-modal-header {
            background-color: #182234;
            border-bottom-color: #1f2937;
        }

        .sw-modal-icon {
            width: 40px;
            height: 40px;
            border-radius: 12px;
            background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #ffffff;
            flex-shrink: 0;
            box-shadow: 0 4px 10px rgba(245, 158, 11, 0.3);
        }

        .sw-modal-footer {
            padding: 1.25rem 1.75rem;
            background-color: #f9fafb;
            border-top: 1px solid #f3f4f6;
            display: flex;
            justify-content: flex-end;
            gap: 0.75rem;
        }

        .dark .sw-modal-footer {
            background-color: #182234;
            border-top-color: #1f2937;
        }
    </style>

    <div
        class="sw-wrap"
        x-data="{
            activeTab: @entangle('activeTab').live,
            copied: false,
            init() {
                const getTabFromHash = () => {
                    const raw = (window.location.hash || '').replace('#', '').trim().toLowerCase();
                    if (!raw) return null;
                    const map = {
                        'overview': 'overview',
                        'wallets': 'overview',
                        'funding': 'overview',
                        'payouts': 'payouts',
                        'withdrawals': 'payouts',
                        'settlement': 'payouts',
                        'policy': 'policy',
                        'fee': 'policy',
                        'fees': 'policy',
                        'funding-fee': 'policy'
                    };
                    return map[raw] || null;
                };

                const initial = getTabFromHash();
                if (initial) {
                    this.activeTab = initial;
                } else if (this.activeTab) {
                    window.history.replaceState(null, '', '#' + this.activeTab);
                }

                window.addEventListener('hashchange', () => {
                    const next = getTabFromHash();
                    if (next && next !== this.activeTab) {
                        this.activeTab = next;
                    }
                });

                this.$watch('activeTab', (value) => {
                    if (value && window.location.hash.replace('#', '') !== value) {
                        window.history.replaceState(null, '', '#' + value);
                    }
                });
            },
            selectTab(tab) {
                this.activeTab = tab;
                window.history.pushState(null, '', '#' + tab);
            },
            copyAccount(num) {
                navigator.clipboard.writeText(num);
                this.copied = true;
                setTimeout(() => this.copied = false, 1800);
            }
        }"
    >
        {{-- SEGMENTED NAVIGATION TABS (MATCHES BILLING & PRICING-RATES) --}}
        <div>
            <div class="sw-segmented-tabs">
                <button
                    type="button"
                    @click="selectTab('overview')"
                    :class="activeTab === 'overview' ? 'active' : ''"
                    class="sw-tab-btn {{ $activeTab === 'overview' ? 'active' : '' }}"
                >
                    <svg style="width: 16px; height: 16px;" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <span>Wallets &amp; Funding</span>
                </button>

                <button
                    type="button"
                    @click="selectTab('payouts')"
                    :class="activeTab === 'payouts' ? 'active' : ''"
                    class="sw-tab-btn {{ $activeTab === 'payouts' ? 'active' : '' }}"
                >
                    <svg style="width: 16px; height: 16px;" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>Profit Withdrawals &amp; Settlement</span>
                </button>

                <button
                    type="button"
                    @click="selectTab('policy')"
                    :class="activeTab === 'policy' ? 'active' : ''"
                    class="sw-tab-btn {{ $activeTab === 'policy' ? 'active' : '' }}"
                >
                    <svg style="width: 16px; height: 16px;" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                    <span>Customer Funding Fee</span>
                </button>
            </div>
        </div>

        {{-- ======================================================== --}}
        {{-- TAB 1: WALLETS & FUNDING                                 --}}
        {{-- ======================================================== --}}
        @if($activeTab === 'overview')
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">

                {{-- TOP SUMMARY WALLET CARDS (MATCHES BILLING TOP GRID) --}}
                <div class="sw-grid-2">
                    {{-- Operating Wallet Card --}}
                    <div class="sw-card">
                        <div class="sw-amber-glow"></div>

                        <div>
                            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
                                <h3 class="sw-eyebrow">Operating Balance</h3>
                                <span class="sw-status-pill">
                                    <span style="width: 6px; height: 6px; border-radius: 50%; background-color: #10b981;"></span>
                                    Operational
                                </span>
                            </div>

                            <div style="margin-top: 1rem;">
                                <div class="sw-hero-amount">₦{{ number_format($balance, 2) }}</div>
                                <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.5rem 0 0 0;" class="dark:text-gray-400">
                                    Used automatically for wholesale VTU execution, data bundles, airtime, and identity lookups.
                                </p>
                            </div>
                        </div>

                        <div style="display: flex; flex-direction: column; gap: 0.625rem; padding-top: 1rem; border-top: 1px solid #f3f4f6;" class="dark:border-gray-800">
                            <div class="sw-meta-row">
                                <span class="sw-meta-label">Wallet Type</span>
                                <span class="sw-chip sw-chip-amber">Main Vending Float</span>
                            </div>
                            <div class="sw-meta-row">
                                <span class="sw-meta-label">Auto-Funding Channel</span>
                                <span class="sw-meta-value">{{ $virtualAccount ? $virtualAccount->bank_name : 'Not Setup Yet' }}</span>
                            </div>
                        </div>
                    </div>

                    {{-- Store Profit Wallet Card --}}
                    <div class="sw-card">
                        <div class="sw-amber-glow"></div>

                        <div>
                            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
                                <h3 class="sw-eyebrow">Store Profit Margin</h3>
                                <span class="sw-chip sw-chip-green">Withdrawable Profit</span>
                            </div>

                            <div style="margin-top: 1rem; display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
                                <div>
                                    <div class="sw-hero-amount">₦{{ number_format($profitBalance, 2) }}</div>
                                    <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.5rem 0 0 0;" class="dark:text-gray-400">
                                        Accumulated profit margins &amp; retail customer markups.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; padding-top: 1rem; border-top: 1px solid #f3f4f6;" class="dark:border-gray-800">
                            <div style="font-size: 0.8125rem; color: #6b7280;" class="dark:text-gray-400">
                                Fee: <strong style="color: #111827;" class="dark:text-white">₦{{ number_format($payoutFee, 0) }}</strong> · Min: <strong style="color: #111827;" class="dark:text-white">₦{{ number_format($minWithdrawal, 0) }}</strong>
                            </div>
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <button type="button" @click="selectTab('payouts')" class="sw-secondary-btn">
                                    View Payouts
                                </button>
                                <button type="button" wire:click="openWithdrawalModal" class="sw-primary-btn">
                                    Withdraw Profit &rarr;
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {{-- VIRTUAL ACCOUNT CARD --}}
                <div class="sw-panel">
                    <div class="sw-panel-header">
                        <div>
                            <h3 style="font-size: 1rem; font-weight: 800; color: #111827; margin: 0;" class="dark:text-white">
                                Dedicated Store Virtual Account
                            </h3>
                            <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.25rem 0 0 0;" class="dark:text-gray-400">
                                Transfer from any Nigerian banking app to credit your Operating Balance automatically within seconds.
                            </p>
                        </div>
                        @if($virtualAccount)
                            <span class="sw-status-pill">
                                <span style="width: 6px; height: 6px; border-radius: 50%; background-color: #10b981;"></span>
                                Instant Auto-Credit Active
                            </span>
                        @else
                            <span class="sw-chip sw-chip-amber">Setup Required</span>
                        @endif
                    </div>

                    <div style="padding: 1.5rem;">
                        @if($virtualAccount)
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem;">
                                <div class="sw-tile">
                                    <span class="sw-eyebrow">Bank Name</span>
                                    <div style="font-size: 1rem; font-weight: 700; color: #111827; margin-top: 0.375rem;" class="dark:text-white">
                                        {{ $virtualAccount->bank_name }}
                                    </div>
                                </div>

                                <div class="sw-tile sw-tile-amber">
                                    <span class="sw-eyebrow" style="color: #b45309;">Account Number</span>
                                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-top: 0.375rem;">
                                        <span class="sw-num dark:text-white" style="font-size: 1.25rem; font-weight: 800; color: #111827; letter-spacing: 0.04em;">
                                            {{ $virtualAccount->account_number }}
                                        </span>
                                        <button
                                            type="button"
                                            @click="copyAccount('{{ $virtualAccount->account_number }}')"
                                            class="sw-preset-btn"
                                            title="Copy Account Number"
                                        >
                                            <span x-show="!copied">Copy</span>
                                            <span x-show="copied" style="color: #059669;">Copied ✓</span>
                                        </button>
                                    </div>
                                </div>

                                <div class="sw-tile">
                                    <span class="sw-eyebrow">Account Name</span>
                                    <div style="font-size: 0.9375rem; font-weight: 700; color: #111827; margin-top: 0.375rem;" class="dark:text-white">
                                        {{ $virtualAccount->account_name }}
                                    </div>
                                </div>
                            </div>
                        @else
                            <div class="sw-tile" style="border-style: dashed; text-align: center; padding: 1.75rem;">
                                <p style="font-size: 0.875rem; color: #4b5563; margin: 0 auto 1rem auto; max-width: 520px;" class="dark:text-gray-300">
                                    Generate your dedicated virtual bank account using your NIN or BVN to unlock instant store wallet auto-funding.
                                </p>
                                <div style="display: flex; flex-wrap: wrap; gap: 0.625rem; justify-content: center; max-width: 540px; margin: 0 auto;">
                                    <select wire:model.live="kycType" class="sw-input" style="width: auto;">
                                        <option value="nin">National Identity (NIN)</option>
                                        <option value="bvn">Bank Verification (BVN)</option>
                                    </select>
                                    <input
                                        type="text"
                                        maxlength="11"
                                        wire:model="kycNumber"
                                        placeholder="11-digit KYC Number"
                                        class="sw-input"
                                        style="flex: 1; min-width: 170px;"
                                    />
                                    <button type="button" wire:click="generateVirtualAccount" wire:loading.attr="disabled" class="sw-primary-btn">
                                        <span wire:loading.remove wire:target="generateVirtualAccount">Generate Account</span>
                                        <span wire:loading wire:target="generateVirtualAccount">Creating...</span>
                                    </button>
                                </div>
                                @error('kycNumber')
                                    <div style="font-size: 0.75rem; color: #dc2626; margin-top: 0.5rem;">{{ $message }}</div>
                                @enderror
                                @error('phone')
                                    <div style="font-size: 0.75rem; color: #dc2626; margin-top: 0.25rem;">{{ $message }}</div>
                                @enderror
                            </div>
                        @endif
                    </div>
                </div>

                {{-- RECENT OPERATING TRANSACTIONS --}}
                <div class="sw-panel">
                    <div class="sw-panel-header">
                        <div>
                            <h3 style="font-size: 1rem; font-weight: 800; color: #111827; margin: 0;" class="dark:text-white">
                                Recent Operating Transactions
                            </h3>
                            <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.25rem 0 0 0;" class="dark:text-gray-400">
                                Latest wallet credits, wholesale debits, and auto-refunds on your main wallet.
                            </p>
                        </div>
                        <span class="sw-chip">Latest 15 Events</span>
                    </div>

                    @if($transactions->isEmpty())
                        <div style="text-align: center; padding: 3rem 1rem; color: #6b7280; font-size: 0.875rem;">
                            No recent transactions found on the operating wallet yet.
                        </div>
                    @else
                        <div class="sw-desktop-table-wrap">
                            <table class="sw-table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Reference</th>
                                        <th>Description</th>
                                        <th>Type</th>
                                        <th style="text-align: right;">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($transactions as $txn)
                                        <tr>
                                            <td style="color: #6b7280; font-size: 0.8125rem; white-space: nowrap;">
                                                {{ $txn->created_at->format('M d, Y · H:i') }}
                                            </td>
                                            <td class="sw-num" style="font-weight: 600; font-size: 0.8125rem;">
                                                {{ $txn->reference ?? '—' }}
                                            </td>
                                            <td style="font-weight: 500; color: #111827;" class="dark:text-gray-200">
                                                {{ $txn->description ?? 'Wallet Transaction' }}
                                            </td>
                                            <td>
                                                @if($txn->type === 'credit')
                                                    <span class="sw-chip sw-chip-green">Credit</span>
                                                @else
                                                    <span class="sw-chip sw-chip-danger">Debit</span>
                                                @endif
                                            </td>
                                            <td class="sw-num dark:text-white" style="text-align: right; font-weight: 700; color: {{ $txn->type === 'credit' ? '#059669' : '#111827' }};">
                                                {{ $txn->type === 'credit' ? '+' : '-' }}₦{{ number_format($txn->amount, 2) }}
                                            </td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>

                        <div class="sw-mobile-list">
                            @foreach($transactions as $txn)
                                <div class="sw-mobile-item">
                                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem;">
                                        <div style="font-weight: 600; font-size: 0.875rem; color: #111827;" class="dark:text-white">
                                            {{ $txn->description ?? 'Wallet Transaction' }}
                                        </div>
                                        <span class="sw-num" style="font-weight: 700; font-size: 0.875rem; white-space: nowrap; color: {{ $txn->type === 'credit' ? '#059669' : '#111827' }};">
                                            {{ $txn->type === 'credit' ? '+' : '-' }}₦{{ number_format($txn->amount, 2) }}
                                        </span>
                                    </div>
                                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; font-size: 0.75rem; color: #6b7280;">
                                        <span class="sw-num">{{ $txn->reference ?? '—' }}</span>
                                        <span>{{ $txn->created_at->format('M d, H:i') }}</span>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    @endif
                </div>

            </div>
        @endif

        {{-- ======================================================== --}}
        {{-- TAB 2: PROFIT WITHDRAWALS & SETTLEMENT                   --}}
        {{-- ======================================================== --}}
        @if($activeTab === 'payouts')
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">

                <div class="sw-grid-2">
                    {{-- Profit Balance Payout Card --}}
                    <div class="sw-card">
                        <div class="sw-amber-glow"></div>

                        <div>
                            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
                                <h3 class="sw-eyebrow">Store Profit Balance</h3>
                                <span class="sw-chip sw-chip-green">Available to Withdraw</span>
                            </div>

                            <div style="margin-top: 1rem;">
                                <div class="sw-hero-amount">₦{{ number_format($profitBalance, 2) }}</div>
                                <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.5rem 0 0 0;" class="dark:text-gray-400">
                                    Net profit accrued from retail customer transactions and service markups.
                                </p>
                            </div>
                        </div>

                        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; padding-top: 1rem; border-top: 1px solid #f3f4f6;" class="dark:border-gray-800">
                            <span style="font-size: 0.8125rem; color: #6b7280;" class="dark:text-gray-400">
                                Min: <strong style="color: #111827;" class="dark:text-white">₦{{ number_format($minWithdrawal, 2) }}</strong> · Fee: <strong style="color: #111827;" class="dark:text-white">₦{{ number_format($payoutFee, 2) }}</strong>
                            </span>
                            <button type="button" wire:click="openWithdrawalModal" class="sw-primary-btn">
                                Request Payout &rarr;
                            </button>
                        </div>
                    </div>

                    {{-- Settlement Destination Card --}}
                    <div class="sw-card">
                        <div>
                            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
                                <h3 class="sw-eyebrow">Settlement Destination</h3>
                                @if($settlement)
                                    @if($settlement->status === 'approved')
                                        <span class="sw-status-pill">
                                            <span style="width: 6px; height: 6px; border-radius: 50%; background-color: #10b981;"></span>
                                            Verified &amp; Active
                                        </span>
                                    @elseif($settlement->status === 'pending')
                                        <span class="sw-chip sw-chip-amber">Pending Approval</span>
                                    @else
                                        <span class="sw-chip sw-chip-danger">Rejected</span>
                                    @endif
                                @else
                                    <span class="sw-chip sw-chip-amber">Not Configured</span>
                                @endif
                            </div>

                            @if($settlement)
                                <div class="sw-tile" style="margin-top: 1rem;">
                                    <div style="font-size: 1rem; font-weight: 800; color: #111827;" class="dark:text-white">
                                        {{ $settlement->bank_name }}
                                    </div>
                                    <div class="sw-num" style="font-size: 1.125rem; font-weight: 700; color: #d97706; margin-top: 0.25rem; letter-spacing: 0.03em;">
                                        {{ $settlement->account_number }}
                                    </div>
                                    <div style="font-size: 0.8125rem; color: #6b7280; margin-top: 0.25rem;" class="dark:text-gray-400">
                                        {{ $settlement->account_name }}
                                    </div>
                                </div>
                            @else
                                <p style="font-size: 0.875rem; color: #6b7280; margin: 1rem 0 0 0;" class="dark:text-gray-400">
                                    Link your Nigerian commercial bank account to receive verified profit payouts.
                                </p>
                            @endif
                        </div>

                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding-top: 1rem; border-top: 1px solid #f3f4f6;" class="dark:border-gray-800">
                            <span style="font-size: 0.75rem; color: #6b7280;">Owner verification required on edits</span>
                            <button type="button" wire:click="openSettlementModal" class="sw-secondary-btn">
                                {{ $settlement ? 'Update Bank Account' : 'Add Bank Account' }}
                            </button>
                        </div>
                    </div>
                </div>

                {{-- PAYOUT HISTORY PANEL --}}
                <div class="sw-panel">
                    <div class="sw-panel-header">
                        <div>
                            <h3 style="font-size: 1rem; font-weight: 800; color: #111827; margin: 0;" class="dark:text-white">
                                Profit Payout History
                            </h3>
                            <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.25rem 0 0 0;" class="dark:text-gray-400">
                                Complete log of withdrawals requested to your settlement bank account.
                            </p>
                        </div>
                        <span class="sw-chip">{{ $withdrawals->count() }} {{ \Illuminate\Support\Str::plural('Payout', $withdrawals->count()) }}</span>
                    </div>

                    @if($withdrawals->isEmpty())
                        <div style="text-align: center; padding: 3rem 1rem; color: #6b7280; font-size: 0.875rem;">
                            No profit withdrawals requested yet. When you request a payout, it will appear here.
                        </div>
                    @else
                        <div class="sw-desktop-table-wrap">
                            <table class="sw-table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Reference</th>
                                        <th>Requested</th>
                                        <th>Fee</th>
                                        <th>Net Payout</th>
                                        <th>Bank Destination</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($withdrawals as $w)
                                        <tr>
                                            <td style="color: #6b7280; font-size: 0.8125rem; white-space: nowrap;">
                                                {{ $w->created_at->format('M d, Y · H:i') }}
                                            </td>
                                            <td class="sw-num" style="font-weight: 600; font-size: 0.8125rem;">{{ $w->reference }}</td>
                                            <td class="sw-num" style="font-weight: 600;">₦{{ number_format($w->amount, 2) }}</td>
                                            <td class="sw-num" style="color: #dc2626;">-₦{{ number_format($w->fee ?? 100, 2) }}</td>
                                            <td class="sw-num" style="font-weight: 700; color: #059669;">
                                                ₦{{ number_format($w->net_amount ?? max(0, $w->amount - 100), 2) }}
                                            </td>
                                            <td>
                                                <div style="font-weight: 600; color: #111827;" class="dark:text-white">{{ $w->bank_name }}</div>
                                                <div class="sw-num" style="font-size: 0.75rem; color: #6b7280;">{{ $w->account_number }}</div>
                                            </td>
                                            <td>
                                                @if($w->status === 'completed' || $w->status === 'approved')
                                                    <span class="sw-chip sw-chip-green">{{ ucfirst($w->status) }}</span>
                                                @elseif($w->status === 'rejected')
                                                    <span class="sw-chip sw-chip-danger">Rejected</span>
                                                @else
                                                    <span class="sw-chip sw-chip-amber">Pending</span>
                                                @endif
                                            </td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>

                        <div class="sw-mobile-list">
                            @foreach($withdrawals as $w)
                                <div class="sw-mobile-item">
                                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
                                        <span class="sw-num" style="font-weight: 700; font-size: 0.9375rem; color: #059669;">
                                            ₦{{ number_format($w->net_amount ?? max(0, $w->amount - 100), 2) }}
                                        </span>
                                        @if($w->status === 'completed' || $w->status === 'approved')
                                            <span class="sw-chip sw-chip-green">{{ ucfirst($w->status) }}</span>
                                        @elseif($w->status === 'rejected')
                                            <span class="sw-chip sw-chip-danger">Rejected</span>
                                        @else
                                            <span class="sw-chip sw-chip-amber">Pending</span>
                                        @endif
                                    </div>
                                    <div style="font-size: 0.8125rem; color: #374151;" class="dark:text-gray-300">
                                        {{ $w->bank_name }} · <span class="sw-num">{{ $w->account_number }}</span>
                                    </div>
                                    <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.75rem; color: #6b7280;">
                                        <span class="sw-num">{{ $w->reference }}</span>
                                        <span>{{ $w->created_at->format('M d, Y') }}</span>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    @endif
                </div>

            </div>
        @endif

        {{-- ======================================================== --}}
        {{-- TAB 3: CUSTOMER FUNDING FEE POLICY                       --}}
        {{-- ======================================================== --}}
        @if($activeTab === 'policy')
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">

                {{-- OVERVIEW CARDS --}}
                <div class="sw-grid-2">
                    <div class="sw-card">
                        <div>
                            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
                                <h3 class="sw-eyebrow">Platform Base Gateway Fee</h3>
                                <span class="sw-chip sw-chip-amber">Cost to Store</span>
                            </div>

                            <div style="margin-top: 1rem;">
                                <div class="sw-hero-amount" style="font-size: 1.75rem;">
                                    {{ $this->getPlatformFeePercent() }}%
                                    <span style="font-size: 0.9375rem; font-weight: 500; color: #6b7280;">
                                        (Cap ₦{{ number_format($this->getPlatformFeeCap(), 2) }})
                                    </span>
                                </div>
                                <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.5rem 0 0 0;" class="dark:text-gray-400">
                                    Standard processing fee charged by our banking infrastructure provider on incoming customer virtual account deposits.
                                </p>
                            </div>
                        </div>

                        <div style="padding-top: 1rem; border-top: 1px solid #f3f4f6; font-size: 0.8125rem; color: #6b7280;" class="dark:border-gray-800 dark:text-gray-400">
                            Capped at ₦{{ number_format($this->getPlatformFeeCap(), 0) }} on large deposits.
                        </div>
                    </div>

                    <div class="sw-card">
                        <div class="sw-amber-glow"></div>

                        <div>
                            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
                                <h3 class="sw-eyebrow">Your Active Customer Policy</h3>
                                @if($customerFeeType === 'free')
                                    <span class="sw-chip sw-chip-danger">Store Pays Fee</span>
                                @elseif($customerFeeType === 'percentage' && $customerFeeAmount == $this->getPlatformFeePercent() && $customerFeeCap == $this->getPlatformFeeCap())
                                    <span class="sw-status-pill">Standard Protected</span>
                                @elseif($customerFeeType === 'percentage' && $customerFeeAmount > $this->getPlatformFeePercent())
                                    <span class="sw-status-pill">Profitable Markup</span>
                                @else
                                    <span class="sw-chip sw-chip-amber">Custom Config</span>
                                @endif
                            </div>

                            <div style="margin-top: 1rem;">
                                <div class="sw-hero-amount" style="font-size: 1.75rem;">
                                    @if($customerFeeType === 'free')
                                        0% (Free Funding)
                                    @elseif($customerFeeType === 'flat')
                                        ₦{{ number_format($customerFeeAmount, 2) }} Flat
                                    @else
                                        {{ $customerFeeAmount }}%
                                        <span style="font-size: 0.9375rem; font-weight: 500; color: #6b7280;">
                                            (Cap ₦{{ number_format($customerFeeCap, 2) }})
                                        </span>
                                    @endif
                                </div>
                                <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.5rem 0 0 0;" class="dark:text-gray-400">
                                    @if($customerFeeType === 'free')
                                        Your store absorbs all gateway fees from your Operating Balance. Customers receive 100% of their deposit.
                                    @elseif($customerFeeType === 'flat')
                                        Customers pay a fixed ₦{{ number_format($customerFeeAmount, 2) }} charge per bank transfer.
                                    @else
                                        Customers pay a {{ $customerFeeAmount }}% transfer fee (maximum ₦{{ number_format($customerFeeCap, 2) }}).
                                    @endif
                                </p>
                            </div>
                        </div>

                        <div style="padding-top: 1rem; border-top: 1px solid #f3f4f6; font-size: 0.8125rem; color: #6b7280;" class="dark:border-gray-800 dark:text-gray-400">
                            Visible to customers on their storefront funding screen.
                        </div>
                    </div>
                </div>

                {{-- INFO BANNER (AMBER-ALIGNED) --}}
                <div class="sw-card" style="flex-direction: row; align-items: flex-start; gap: 0.875rem; padding: 1.125rem 1.5rem; background-color: #fffbeb; border-color: rgba(245, 158, 11, 0.35);">
                    <svg style="width: 20px; height: 20px; color: #d97706; flex-shrink: 0; margin-top: 2px;" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div style="font-size: 0.8125rem; color: #92400e; line-height: 1.5;">
                        <strong>Platform Default (1% capped at ₦1,000):</strong>
                        Matching the platform's base gateway cost guarantees your business never loses money when retail customers deposit funds into their wallets. Setting a higher rate credits the surplus directly to your Store Profit Wallet.
                    </div>
                </div>

                {{-- SETTINGS FORM PANEL --}}
                <div class="sw-panel">
                    <div class="sw-panel-header">
                        <div>
                            <h3 style="font-size: 1rem; font-weight: 800; color: #111827; margin: 0;" class="dark:text-white">
                                Configure Customer Funding Fee Policy
                            </h3>
                            <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.25rem 0 0 0;" class="dark:text-gray-400">
                                Choose how gateway processing charges are handled on your storefront.
                            </p>
                        </div>
                    </div>

                    <div style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1.25rem; max-width: 720px;">
                        <div>
                            <label class="sw-eyebrow" style="display: block; margin-bottom: 0.625rem;">Fee Policy Mode</label>
                            <div class="sw-policy-grid">
                                <label class="sw-policy-option {{ $customerFeeType === 'percentage' ? 'is-selected' : '' }}">
                                    <div style="display: flex; align-items: center; justify-content: space-between;">
                                        <span style="font-size: 0.875rem; font-weight: 700; color: {{ $customerFeeType === 'percentage' ? '#b45309' : '#111827' }};" class="dark:text-white">
                                            Percentage (%)
                                        </span>
                                        <input type="radio" wire:model.live="customerFeeType" value="percentage" style="accent-color: #f59e0b;" />
                                    </div>
                                    <span style="font-size: 0.75rem; color: #6b7280;" class="dark:text-gray-400">Recommended standard with cap</span>
                                </label>

                                <label class="sw-policy-option {{ $customerFeeType === 'flat' ? 'is-selected' : '' }}">
                                    <div style="display: flex; align-items: center; justify-content: space-between;">
                                        <span style="font-size: 0.875rem; font-weight: 700; color: {{ $customerFeeType === 'flat' ? '#b45309' : '#111827' }};" class="dark:text-white">
                                            Flat Fee (₦)
                                        </span>
                                        <input type="radio" wire:model.live="customerFeeType" value="flat" style="accent-color: #f59e0b;" />
                                    </div>
                                    <span style="font-size: 0.75rem; color: #6b7280;" class="dark:text-gray-400">Fixed amount per deposit</span>
                                </label>

                                <label class="sw-policy-option {{ $customerFeeType === 'free' ? 'is-selected' : '' }}">
                                    <div style="display: flex; align-items: center; justify-content: space-between;">
                                        <span style="font-size: 0.875rem; font-weight: 700; color: {{ $customerFeeType === 'free' ? '#b45309' : '#111827' }};" class="dark:text-white">
                                            Free (0%)
                                        </span>
                                        <input type="radio" wire:model.live="customerFeeType" value="free" style="accent-color: #f59e0b;" />
                                    </div>
                                    <span style="font-size: 0.75rem; color: #6b7280;" class="dark:text-gray-400">Store absorbs gateway fees</span>
                                </label>
                            </div>
                            @error('customerFeeType')
                                <span style="display: block; font-size: 0.75rem; color: #dc2626; margin-top: 0.375rem;">{{ $message }}</span>
                            @enderror
                        </div>

                        @if($customerFeeType === 'flat')
                            <div>
                                <label style="display: block; font-size: 0.8125rem; font-weight: 600; color: #374151; margin-bottom: 0.375rem;" class="dark:text-gray-300">
                                    Flat Fee Amount (₦)
                                </label>
                                <input type="number" step="0.01" min="0" wire:model="customerFeeAmount" class="sw-input" style="max-width: 320px;" placeholder="e.g. 50" />
                                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.625rem;">
                                    <button type="button" wire:click="$set('customerFeeAmount', 50.0)" class="sw-preset-btn">₦50.00</button>
                                    <button type="button" wire:click="$set('customerFeeAmount', 100.0)" class="sw-preset-btn">₦100.00</button>
                                    <button type="button" wire:click="$set('customerFeeAmount', 150.0)" class="sw-preset-btn">₦150.00</button>
                                    <button type="button" wire:click="$set('customerFeeAmount', 200.0)" class="sw-preset-btn">₦200.00</button>
                                </div>
                                @error('customerFeeAmount')
                                    <span style="display: block; font-size: 0.75rem; color: #dc2626; margin-top: 0.375rem;">{{ $message }}</span>
                                @enderror
                            </div>
                        @elseif($customerFeeType === 'percentage')
                            <div>
                                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                                    <div>
                                        <label style="display: block; font-size: 0.8125rem; font-weight: 600; color: #374151; margin-bottom: 0.375rem;" class="dark:text-gray-300">
                                            Fee Percentage (%)
                                        </label>
                                        <input type="number" step="0.01" min="0" max="100" wire:model="customerFeeAmount" class="sw-input" placeholder="e.g. 1.0" />
                                        @error('customerFeeAmount')
                                            <span style="display: block; font-size: 0.75rem; color: #dc2626; margin-top: 0.375rem;">{{ $message }}</span>
                                        @enderror
                                    </div>
                                    <div>
                                        <label style="display: block; font-size: 0.8125rem; font-weight: 600; color: #374151; margin-bottom: 0.375rem;" class="dark:text-gray-300">
                                            Maximum Cap (₦)
                                        </label>
                                        <input type="number" step="0.01" min="0" wire:model="customerFeeCap" class="sw-input" placeholder="e.g. 1000" />
                                        @error('customerFeeCap')
                                            <span style="display: block; font-size: 0.75rem; color: #dc2626; margin-top: 0.375rem;">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>
                                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.75rem;">
                                    <button type="button" wire:click="$set('customerFeeAmount', 1.0); $set('customerFeeCap', 1000.0);" class="sw-preset-btn">
                                        1.0% (Cap ₦1,000) · Platform Standard
                                    </button>
                                    <button type="button" wire:click="$set('customerFeeAmount', 1.5); $set('customerFeeCap', 1500.0);" class="sw-preset-btn">
                                        1.5% (Cap ₦1,500) · +0.5% Store Profit
                                    </button>
                                    <button type="button" wire:click="$set('customerFeeAmount', 2.0); $set('customerFeeCap', 2000.0);" class="sw-preset-btn">
                                        2.0% (Cap ₦2,000) · +1.0% Store Profit
                                    </button>
                                </div>
                            </div>
                        @else
                            <div style="background-color: #fef2f2; border: 1px solid #fecaca; border-radius: 12px; padding: 0.875rem 1rem; color: #991b1b; font-size: 0.8125rem;" class="dark:bg-red-950/40 dark:border-red-900 dark:text-red-300">
                                <strong>Caution:</strong> When set to Free, customers receive 100% of their deposit and your store absorbs the 1% platform fee (capped at ₦1,000) from your Operating Balance on every deposit.
                            </div>
                        @endif

                        <div style="display: flex; align-items: center; gap: 0.75rem; padding-top: 0.5rem; flex-wrap: wrap;">
                            <button
                                type="button"
                                wire:click="saveFundingFeeSettings"
                                wire:loading.attr="disabled"
                                class="sw-primary-btn"
                            >
                                <span wire:loading.remove wire:target="saveFundingFeeSettings">Save Policy Changes</span>
                                <span wire:loading wire:target="saveFundingFeeSettings">Saving...</span>
                            </button>

                            <button
                                type="button"
                                wire:click="resetToPlatformDefault"
                                class="sw-secondary-btn"
                            >
                                Reset to Platform Default (1% Cap ₦1,000)
                            </button>
                        </div>
                    </div>
                </div>

                {{-- FREQUENTLY ASKED QUESTIONS (FAQ) --}}
                <div class="sw-panel">
                    <div class="sw-panel-header">
                        <div>
                            <h3 style="font-size: 1rem; font-weight: 800; color: #111827; margin: 0;" class="dark:text-white">
                                Frequently Asked Questions
                            </h3>
                            <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.25rem 0 0 0;" class="dark:text-gray-400">
                                Everything you need to know about customer wallet deposits and funding fees.
                            </p>
                        </div>
                    </div>

                    <div style="padding: 1.25rem 1.5rem; display: flex; flex-direction: column; gap: 0.75rem;" x-data="{ openFaq: null }">
                        @php
                            $faqs = [
                                [
                                    'id' => 1,
                                    'q' => 'What is the Customer Funding Fee?',
                                    'a' => 'When your end-customers fund their virtual wallets via bank transfer, the banking gateway provider charges a transaction processing fee. This setting lets you decide whether your store absorbs the fee or passes it through to customers during deposit.',
                                ],
                                [
                                    'id' => 2,
                                    'q' => 'What fee does AffanHub charge my store?',
                                    'a' => 'AffanHub\'s payment gateway charges 1% per deposit, capped at ₦1,000.00. For example: ₦2,000 deposit = ₦20.00 fee; ₦10,000 deposit = ₦100.00 fee; ₦200,000 deposit = ₦1,000.00 (capped).',
                                ],
                                [
                                    'id' => 3,
                                    'q' => 'Why was my store automatically set to 1% capped at ₦1,000?',
                                    'a' => 'Aligning your deposit policy with the platform\'s standard 1% fee (capped at ₦1,000) protects your business finances so you never accidentally absorb gateway charges out of pocket.',
                                ],
                                [
                                    'id' => 4,
                                    'q' => 'Can I change my policy back to Free or Flat Fee?',
                                    'a' => 'Yes, you have full control. If you choose Free, customers pay ₦0 and your store Operating Balance covers the 1% gateway fee. If you choose Flat Fee, customers pay a fixed Naira amount per deposit.',
                                ],
                                [
                                    'id' => 5,
                                    'q' => 'Can I earn extra profit from customer deposits?',
                                    'a' => 'Yes! If you set a fee above 1% (for example 1.5% with a ₦1,500 cap), 1.0% covers the bank gateway and the remaining 0.5% surplus is credited directly to your Store Profit Wallet.',
                                ],
                                [
                                    'id' => 6,
                                    'q' => 'What does the Maximum Fee Cap do?',
                                    'a' => 'The cap protects high-value depositors from excessive fees. On a ₦500,000 transfer with a ₦1,000 cap, the fee stops at ₦1,000 rather than ₦5,000.',
                                ],
                            ];
                        @endphp

                        @foreach($faqs as $faq)
                            <div class="sw-tile" style="padding: 0.875rem 1.125rem;">
                                <button
                                    type="button"
                                    @click="openFaq = openFaq === {{ $faq['id'] }} ? null : {{ $faq['id'] }}"
                                    style="width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; background: none; border: none; padding: 0; text-align: left; cursor: pointer;"
                                >
                                    <span style="font-size: 0.875rem; font-weight: 700; color: #111827;" class="dark:text-white">
                                        {{ $faq['q'] }}
                                    </span>
                                    <span style="font-size: 1.125rem; line-height: 1; font-weight: 700; color: #d97706;" x-text="openFaq === {{ $faq['id'] }} ? '−' : '+'"></span>
                                </button>
                                <div x-show="openFaq === {{ $faq['id'] }}" x-collapse style="margin-top: 0.625rem; font-size: 0.8125rem; line-height: 1.55; color: #4b5563;" class="dark:text-gray-300">
                                    {{ $faq['a'] }}
                                </div>
                            </div>
                        @endforeach
                    </div>
                </div>

            </div>
        @endif

    </div>

    {{-- ======================================================== --}}
    {{-- WITHDRAWAL MODAL (MATCHING BILLING MODAL PATTERN)        --}}
    {{-- ======================================================== --}}
    @if($withdrawalModalOpen)
        <div
            class="sw-modal-overlay"
            x-data
            @keydown.escape.window="$wire.closeWithdrawalModal()"
        >
            <div class="sw-modal-box">
                <div class="sw-modal-header">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div class="sw-modal-icon">
                            <svg style="width: 20px; height: 20px;" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <div>
                            <h3 style="font-size: 1.0625rem; font-weight: 800; color: #111827; margin: 0;" class="dark:text-white">
                                Withdraw Store Profit
                            </h3>
                            <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.125rem 0 0 0;" class="dark:text-gray-400">
                                Transfer profit balance to your verified settlement bank.
                            </p>
                        </div>
                    </div>
                    <button type="button" wire:click="closeWithdrawalModal" style="background: transparent; border: none; font-size: 1.5rem; line-height: 1; color: #9ca3af; cursor: pointer; padding: 0.25rem;">
                        &times;
                    </button>
                </div>

                <div style="padding: 1.5rem 1.75rem; display: flex; flex-direction: column; gap: 1.125rem;">
                    <div class="sw-tile" style="display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-size: 0.875rem; color: #4b5563;" class="dark:text-gray-300">Available Profit Balance</span>
                        <span class="sw-num" style="font-size: 1.25rem; font-weight: 800; color: #d97706;">
                            ₦{{ number_format($profitBalance, 2) }}
                        </span>
                    </div>

                    @if(! $settlement || $settlement->status !== 'approved')
                        <div style="background-color: #fffbeb; border: 1px solid #fde68a; border-radius: 12px; padding: 0.875rem 1rem; font-size: 0.8125rem; color: #92400e;">
                            <strong>Notice:</strong>
                            @if(! $settlement)
                                You have not linked a settlement bank account yet. Please add your bank details before requesting a payout.
                            @else
                                Your bank account is currently <strong>Pending Super Admin Approval</strong>. You can submit your request once approved.
                            @endif
                        </div>
                    @endif

                    <div>
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.375rem;">
                            <label style="font-size: 0.8125rem; font-weight: 600; color: #374151;" class="dark:text-gray-300">
                                Payout Amount (₦)
                            </label>
                            <span style="font-size: 0.75rem; color: #6b7280;">
                                Min: ₦{{ number_format($minWithdrawal, 0) }} · Fee: ₦{{ number_format($payoutFee, 0) }}
                            </span>
                        </div>

                        <input
                            type="number"
                            step="0.01"
                            min="1000"
                            wire:model.live="withdrawalAmount"
                            placeholder="Enter amount (Min ₦1,000.00)"
                            class="sw-input"
                        />

                        @error('withdrawalAmount')
                            <span style="display: block; font-size: 0.75rem; color: #dc2626; margin-top: 0.375rem;">{{ $message }}</span>
                        @enderror

                        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.625rem;">
                            <button type="button" wire:click="setWithdrawalAmount(1000)" class="sw-preset-btn">₦1,000</button>
                            <button type="button" wire:click="setWithdrawalAmount(5000)" class="sw-preset-btn">₦5,000</button>
                            <button type="button" wire:click="setWithdrawalAmount(10000)" class="sw-preset-btn">₦10,000</button>
                            @if($profitBalance > 0)
                                <button type="button" wire:click="setWithdrawalAmount({{ $profitBalance }})" class="sw-preset-btn">
                                    All Profit (₦{{ number_format($profitBalance, 2) }})
                                </button>
                            @endif
                        </div>
                    </div>

                    @php
                        $inputVal = (float) ($withdrawalAmount ?? 0);
                        $calcFee = $payoutFee;
                        $calcNet = max(0, $inputVal - $calcFee);
                    @endphp

                    @if($inputVal > 0)
                        <div class="sw-tile" style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.875rem;">
                            <div style="display: flex; justify-content: space-between; color: #4b5563;" class="dark:text-gray-300">
                                <span>Requested Payout</span>
                                <span class="sw-num dark:text-white" style="font-weight: 700; color: #111827;">₦{{ number_format($inputVal, 2) }}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; color: #dc2626;">
                                <span>Payout Transfer Fee</span>
                                <span class="sw-num">-₦{{ number_format($calcFee, 2) }}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; font-weight: 800; color: #059669; border-top: 1px dashed #d1d5db; padding-top: 0.625rem; margin-top: 0.25rem;" class="dark:border-gray-700">
                                <span>Net Credit to Bank</span>
                                <span class="sw-num">₦{{ number_format($calcNet, 2) }}</span>
                            </div>

                            @if($inputVal < 1000)
                                <div style="color: #d97706; font-size: 0.75rem; font-weight: 600; margin-top: 0.25rem;">
                                    Minimum payout amount is ₦1,000.00.
                                </div>
                            @elseif($inputVal > $profitBalance)
                                <div style="color: #dc2626; font-size: 0.75rem; font-weight: 600; margin-top: 0.25rem;">
                                    Amount exceeds your available profit of ₦{{ number_format($profitBalance, 2) }}.
                                </div>
                            @endif
                        </div>
                    @endif

                    @if($settlement)
                        <div style="font-size: 0.8125rem; color: #6b7280;" class="dark:text-gray-400">
                            Destination: <strong style="color: #111827;" class="dark:text-white">{{ $settlement->account_name }}</strong> ({{ $settlement->bank_name }} · <span class="sw-num">{{ $settlement->account_number }}</span>)
                        </div>
                    @endif
                </div>

                <div class="sw-modal-footer">
                    <button type="button" wire:click="closeWithdrawalModal" class="sw-secondary-btn">
                        Cancel
                    </button>
                    <button
                        type="button"
                        wire:click="requestProfitWithdrawal"
                        wire:loading.attr="disabled"
                        class="sw-primary-btn"
                        @if(!$settlement || $settlement->status !== 'approved' || $inputVal < 1000 || $inputVal > $profitBalance) disabled @endif
                    >
                        <span wire:loading.remove wire:target="requestProfitWithdrawal">Confirm &amp; Withdraw</span>
                        <span wire:loading wire:target="requestProfitWithdrawal">Submitting...</span>
                    </button>
                </div>
            </div>
        </div>
    @endif

    {{-- ======================================================== --}}
    {{-- SETTLEMENT BANK MODAL (MATCHING BILLING MODAL PATTERN)   --}}
    {{-- ======================================================== --}}
    @if($settlementModalOpen)
        <div
            class="sw-modal-overlay"
            x-data
            @keydown.escape.window="$wire.closeSettlementModal()"
        >
            <div class="sw-modal-box">
                <div class="sw-modal-header">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div class="sw-modal-icon">
                            <svg style="width: 20px; height: 20px;" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                            </svg>
                        </div>
                        <div>
                            <h3 style="font-size: 1.0625rem; font-weight: 800; color: #111827; margin: 0;" class="dark:text-white">
                                {{ $settlement ? 'Update Settlement Bank' : 'Add Settlement Bank' }}
                            </h3>
                            <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.125rem 0 0 0;" class="dark:text-gray-400">
                                Bank details are reviewed and approved by Super Admins.
                            </p>
                        </div>
                    </div>
                    <button type="button" wire:click="closeSettlementModal" style="background: transparent; border: none; font-size: 1.5rem; line-height: 1; color: #9ca3af; cursor: pointer; padding: 0.25rem;">
                        &times;
                    </button>
                </div>

                <div style="padding: 1.5rem 1.75rem; display: flex; flex-direction: column; gap: 1rem;">
                    <div>
                        <label style="display: block; font-size: 0.8125rem; font-weight: 600; color: #374151; margin-bottom: 0.375rem;" class="dark:text-gray-300">
                            Bank Name
                        </label>
                        <select wire:model="settlementBankName" class="sw-input">
                            <option value="">Select your bank...</option>
                            @foreach(\App\Filament\Merchant\Pages\StoreWallet::getNigerianBanks() as $bankKey => $bankLabel)
                                <option value="{{ $bankKey }}">{{ $bankLabel }}</option>
                            @endforeach
                        </select>
                        @error('settlementBankName')
                            <span style="display: block; font-size: 0.75rem; color: #dc2626; margin-top: 0.25rem;">{{ $message }}</span>
                        @enderror
                    </div>

                    <div>
                        <label style="display: block; font-size: 0.8125rem; font-weight: 600; color: #374151; margin-bottom: 0.375rem;" class="dark:text-gray-300">
                            NUBAN Account Number (10 digits)
                        </label>
                        <input type="text" maxlength="10" wire:model="settlementAccountNumber" placeholder="e.g. 0123456789" class="sw-input" />
                        @error('settlementAccountNumber')
                            <span style="display: block; font-size: 0.75rem; color: #dc2626; margin-top: 0.25rem;">{{ $message }}</span>
                        @enderror
                    </div>

                    <div>
                        <label style="display: block; font-size: 0.8125rem; font-weight: 600; color: #374151; margin-bottom: 0.375rem;" class="dark:text-gray-300">
                            Account Holder Name (Must match bank records)
                        </label>
                        <input type="text" wire:model="settlementAccountName" placeholder="e.g. John Doe / Business Name" class="sw-input" />
                        @error('settlementAccountName')
                            <span style="display: block; font-size: 0.75rem; color: #dc2626; margin-top: 0.25rem;">{{ $message }}</span>
                        @enderror
                    </div>
                </div>

                <div class="sw-modal-footer">
                    <button type="button" wire:click="closeSettlementModal" class="sw-secondary-btn">
                        Cancel
                    </button>
                    <button type="button" wire:click="saveSettlementAccount" wire:loading.attr="disabled" class="sw-primary-btn">
                        <span wire:loading.remove wire:target="saveSettlementAccount">Save Bank Details</span>
                        <span wire:loading wire:target="saveSettlementAccount">Saving...</span>
                    </button>
                </div>
            </div>
        </div>
    @endif

</x-filament-panels::page>
