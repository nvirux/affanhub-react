<x-filament-panels::page>
    @php
        $tenant = \Filament\Facades\Filament::getTenant();
        $activeSub = $this->activeSubscription;
        $currentPlan = $this->currentPlan;
        $isEnterprise = $this->isEnterprise;
        $isProOrHigher = $this->isProOrHigher;
        $visiblePlans = $this->visiblePlans;
        $dataPlans = $this->dataPlansList;
        $airtimeDiscounts = $this->airtimeDiscountsList;
    @endphp

    <style>
        .pr-wrap {
            font-family: inherit;
            display: flex;
            flex-direction: column;
            gap: 1.75rem;
            width: 100%;
        }

        /* SUMMARY CARDS (MATCHING BILLING PAGE) */
        .pr-summary-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
        }

        .pr-card {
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
        }

        .dark .pr-card {
            background-color: #111827;
            border-color: rgba(255, 255, 255, 0.08);
        }

        .pr-amber-glow {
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

        .pr-eyebrow {
            font-size: 0.75rem;
            font-weight: 700;
            color: #888888;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin: 0;
        }

        .dark .pr-eyebrow {
            color: #9ca3af;
        }

        .pr-tier-title {
            font-size: 2rem;
            font-weight: 800;
            color: #111111;
            letter-spacing: -0.02em;
            line-height: 1.1;
        }

        .dark .pr-tier-title {
            color: #f9fafb;
        }

        .pr-meta-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.875rem;
        }

        .pr-meta-label {
            color: #666666;
        }

        .dark .pr-meta-label {
            color: #9ca3af;
        }

        .pr-meta-value {
            font-weight: 700;
            color: #111111;
        }

        .dark .pr-meta-value {
            color: #f3f4f6;
        }

        .pr-status-pill {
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

        .dark .pr-status-pill {
            background-color: rgba(16, 185, 129, 0.15);
            color: #6ee7b7;
        }

        .pr-mini-tile {
            padding: 1rem;
            border-radius: 12px;
            background-color: #f9fafb;
            border: 1px solid #f3f4f6;
            display: flex;
            flex-direction: column;
            gap: 0.375rem;
        }

        .pr-mini-tile.is-active {
            background-color: #fffbeb;
            border-color: rgba(245, 158, 11, 0.35);
        }

        .dark .pr-mini-tile {
            background-color: #1f2937;
            border-color: #374151;
        }

        .dark .pr-mini-tile.is-active {
            background-color: rgba(245, 158, 11, 0.08);
            border-color: rgba(245, 158, 11, 0.35);
        }

        .pr-primary-btn {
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
            transition: background-color 0.2s ease, transform 0.15s ease;
            box-shadow: 0 4px 6px rgba(245, 158, 11, 0.18);
            white-space: nowrap;
        }

        .pr-primary-btn:hover {
            background-color: #d97706;
            color: #ffffff;
        }

        .pr-dark-btn {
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

        .pr-dark-btn:hover {
            background-color: #1f2937;
            color: #ffffff;
        }

        .dark .pr-dark-btn {
            background-color: #f59e0b;
            color: #ffffff;
        }

        /* SEGMENTED TABS BAR (MATCHING BILLING INTERVAL TOGGLE) */
        .pr-toolbar-bar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }

        .pr-segmented-tabs {
            display: inline-flex;
            flex-wrap: wrap;
            background-color: #f3f4f6;
            padding: 0.25rem;
            border-radius: 12px;
            align-items: center;
            gap: 0.25rem;
        }

        .dark .pr-segmented-tabs {
            background-color: #1f2937;
        }

        .pr-tab-btn {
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

        .dark .pr-tab-btn {
            color: #9ca3af;
        }

        .pr-tab-btn:hover:not(.active) {
            color: #111827;
        }

        .dark .pr-tab-btn:hover:not(.active) {
            color: #f3f4f6;
        }

        .pr-tab-btn.active {
            background-color: #ffffff;
            color: #d97706;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .dark .pr-tab-btn.active {
            background-color: #111827;
            color: #fbbf24;
        }

        /* MAIN TABLE PANEL */
        .pr-panel {
            background-color: #ffffff;
            border: 1px solid rgba(0, 0, 0, 0.08);
            border-radius: 16px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
            overflow: hidden;
        }

        .dark .pr-panel {
            background-color: #111827;
            border-color: rgba(255, 255, 255, 0.08);
        }

        .pr-panel-header {
            padding: 1.25rem 1.5rem;
            border-bottom: 1px solid #f3f4f6;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }

        .dark .pr-panel-header {
            border-bottom-color: #1f2937;
        }

        .pr-controls {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.75rem;
        }

        .pr-input,
        .pr-select {
            padding: 0.5rem 0.875rem;
            font-size: 0.8125rem;
            font-weight: 500;
            border: 1px solid #e5e7eb;
            border-radius: 10px;
            background-color: #f9fafb;
            color: #111827;
            outline: none;
            transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .pr-input:focus,
        .pr-select:focus {
            border-color: #f59e0b;
            box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.12);
            background-color: #ffffff;
        }

        .dark .pr-input,
        .dark .pr-select {
            background-color: #1f2937;
            border-color: #374151;
            color: #f3f4f6;
        }

        /* DESKTOP TABLE */
        .pr-desktop-table-wrap {
            display: none;
            width: 100%;
            overflow-x: auto;
        }

        @media (min-width: 768px) {
            .pr-desktop-table-wrap {
                display: block;
            }
        }

        .pr-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            font-size: 0.875rem;
        }

        .pr-table th {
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

        .dark .pr-table th {
            background-color: #182234;
            color: #9ca3af;
            border-bottom-color: #1f2937;
        }

        .pr-table th.is-current-col {
            background-color: #fffbeb;
            color: #b45309;
        }

        .dark .pr-table th.is-current-col {
            background-color: rgba(245, 158, 11, 0.12);
            color: #fbbf24;
        }

        .pr-table td {
            padding: 0.875rem 1.25rem;
            border-bottom: 1px solid #f3f4f6;
            color: #374151;
            vertical-align: middle;
        }

        .dark .pr-table td {
            border-bottom-color: #1f2937;
            color: #d1d5db;
        }

        .pr-table td.is-current-col {
            background-color: rgba(255, 251, 235, 0.55);
        }

        .dark .pr-table td.is-current-col {
            background-color: rgba(245, 158, 11, 0.05);
        }

        .pr-table tbody tr:hover td {
            background-color: #f9fafb;
        }

        .dark .pr-table tbody tr:hover td {
            background-color: rgba(31, 41, 55, 0.45);
        }

        .pr-table tbody tr:last-child td {
            border-bottom: none;
        }

        .pr-num {
            font-variant-numeric: tabular-nums;
            font-weight: 700;
            color: #111827;
        }

        .dark .pr-num {
            color: #f9fafb;
        }

        .pr-chip {
            display: inline-flex;
            align-items: center;
            padding: 0.1875rem 0.5rem;
            border-radius: 6px;
            font-size: 0.725rem;
            font-weight: 600;
            background-color: #f3f4f6;
            color: #374151;
        }

        .dark .pr-chip {
            background-color: #1f2937;
            color: #d1d5db;
        }

        .pr-chip-amber {
            background-color: #fef3c7;
            color: #b45309;
        }

        .dark .pr-chip-amber {
            background-color: rgba(245, 158, 11, 0.18);
            color: #fbbf24;
        }

        .pr-chip-green {
            background-color: #ecfdf5;
            color: #065f46;
        }

        .dark .pr-chip-green {
            background-color: rgba(16, 185, 129, 0.15);
            color: #6ee7b7;
        }

        /* MOBILE CARDS */
        .pr-mobile-list {
            display: block;
        }

        @media (min-width: 768px) {
            .pr-mobile-list {
                display: none;
            }
        }

        .pr-mobile-item {
            padding: 1rem 1.25rem;
            border-bottom: 1px solid #f3f4f6;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }

        .dark .pr-mobile-item {
            border-bottom-color: #1f2937;
        }

        .pr-mobile-item:last-child {
            border-bottom: none;
        }

        .pr-mobile-tier-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
            gap: 0.5rem;
        }

        .pr-mobile-tier-box {
            padding: 0.5rem 0.625rem;
            border-radius: 8px;
            background-color: #f9fafb;
            border: 1px solid #f3f4f6;
        }

        .pr-mobile-tier-box.is-current {
            background-color: #fffbeb;
            border-color: rgba(245, 158, 11, 0.35);
        }

        .dark .pr-mobile-tier-box {
            background-color: #1f2937;
            border-color: #374151;
        }

        .dark .pr-mobile-tier-box.is-current {
            background-color: rgba(245, 158, 11, 0.08);
            border-color: rgba(245, 158, 11, 0.35);
        }
    </style>

    <div class="pr-wrap">
        {{-- TOP SECTION: ACTIVE TIER & PLAN COMPARISON SUMMARY (MIRRORS BILLING PAGE) --}}
        <div class="pr-summary-grid">
            {{-- Left Card: Active Rate Tier --}}
            <div class="pr-card">
                <div class="pr-amber-glow"></div>

                <div>
                    <h3 class="pr-eyebrow">Active Rate Tier</h3>
                    <div style="margin-top: 1rem; display: flex; align-items: baseline; gap: 0.5rem; flex-wrap: wrap;">
                        <span class="pr-tier-title">{{ $currentPlan?->name ?? 'Starter' }}</span>
                        <span style="font-size: 0.875rem; font-weight: 500; color: #666666;" class="dark:text-gray-400">
                            / Wholesale Tier
                        </span>
                    </div>
                </div>

                <div style="margin-top: 1.75rem; display: flex; flex-direction: column; gap: 0.75rem;">
                    <div class="pr-meta-row">
                        <span class="pr-meta-label">Pricing Status</span>
                        <span class="pr-status-pill">
                            <span style="width: 6px; height: 6px; border-radius: 50%; background-color: #10b981;"></span>
                            {{ $isEnterprise ? 'Enterprise VIP Active' : ($isProOrHigher ? 'Pro Wholesale Active' : 'Standard Rates') }}
                        </span>
                    </div>

                    <div class="pr-meta-row">
                        <span class="pr-meta-label">Active Data Bundles</span>
                        <span class="pr-meta-value">{{ $this->dataPlansCount }} Plans</span>
                    </div>

                    <div class="pr-meta-row">
                        <span class="pr-meta-label">Max Airtime Discount</span>
                        <span class="pr-meta-value">{{ number_format($this->maxActiveAirtimeDiscount, 2) }}% Off</span>
                    </div>
                </div>
            </div>

            {{-- Right Card: Visible Plans Breakdown + Quick Action --}}
            <div class="pr-card" style="gap: 1rem;">
                <div>
                    <h3 class="pr-eyebrow" style="margin-bottom: 0.875rem;">Available Wholesale Pricing Tiers</h3>

                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 0.75rem;">
                        @foreach($visiblePlans as $tierPlan)
                            @php
                                $isCurrentTier = $currentPlan && $currentPlan->id === $tierPlan->id;
                                $tierSlug = strtolower((string) $tierPlan->slug);
                            @endphp
                            <div class="pr-mini-tile {{ $isCurrentTier ? 'is-active' : '' }}">
                                <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
                                    <span style="font-size: 0.875rem; font-weight: 700; color: #111827;" class="dark:text-white">
                                        {{ $tierPlan->name }}
                                    </span>
                                    @if($isCurrentTier)
                                        <span class="pr-chip pr-chip-amber">Your Tier</span>
                                    @elseif($tierSlug === 'pro')
                                        <span class="pr-chip pr-chip-green">Lower Cost</span>
                                    @else
                                        <span class="pr-chip">Free</span>
                                    @endif
                                </div>
                                <div style="font-size: 0.75rem; color: #6b7280;" class="dark:text-gray-400">
                                    @if($tierSlug === 'starter')
                                        ₦0/mo · Base wholesale rates
                                    @elseif($tierSlug === 'pro')
                                        ₦{{ number_format((float) ($tierPlan->price_monthly ?? 0), 0) }}/mo · Discounted VTU rates
                                    @elseif($tierSlug === 'enterprise')
                                        VIP Tier · Lowest wholesale rates
                                    @else
                                        {{ $tierPlan->description ?? 'Custom rate tier' }}
                                    @endif
                                </div>
                            </div>
                        @endforeach
                    </div>
                </div>

                <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; padding-top: 0.5rem; border-top: 1px solid #f3f4f6;" class="dark:border-gray-800">
                    <span style="font-size: 0.8125rem; color: #6b7280;" class="dark:text-gray-400">
                        @if(!$isProOrHigher)
                            Upgrade to Pro to unlock lower wholesale rates across all networks.
                        @else
                            Set your storefront customer margins to maximize profit on every sale.
                        @endif
                    </span>

                    @if(!$isProOrHigher)
                        <a href="{{ route('filament.merchant.pages.billing', ['tenant' => $tenant->public_id]) }}" class="pr-primary-btn">
                            Upgrade to Pro &rarr;
                        </a>
                    @else
                        <a href="{{ \App\Filament\Merchant\Resources\StoreDataPlanResource::getUrl('index') }}" class="pr-dark-btn">
                            Manage Store Pricing &rarr;
                        </a>
                    @endif
                </div>
            </div>
        </div>

        {{-- NAVIGATION TABS + QUICK FILTERS --}}
        <div class="pr-toolbar-bar">
            <div class="pr-segmented-tabs">
                <button
                    type="button"
                    wire:click="selectTab('data')"
                    class="pr-tab-btn {{ $activeTab === 'data' ? 'active' : '' }}"
                >
                    Data Bundles
                </button>
                <button
                    type="button"
                    wire:click="selectTab('airtime')"
                    class="pr-tab-btn {{ $activeTab === 'airtime' ? 'active' : '' }}"
                >
                    Airtime Discounts
                </button>
                <button
                    type="button"
                    wire:click="selectTab('identity')"
                    class="pr-tab-btn {{ ($activeTab === 'identity' || $activeTab === 'utilities') ? 'active' : '' }}"
                >
                    Identity Services
                </button>
            </div>

            @if($activeTab === 'data')
                <div class="pr-controls">
                    <select wire:model.live="selectedNetwork" class="pr-select" aria-label="Filter by network">
                        <option value="all">All Networks</option>
                        @foreach($this->networks as $net)
                            <option value="{{ $net->id }}">{{ $net->name }}</option>
                        @endforeach
                    </select>

                    <input
                        type="text"
                        wire:model.live.debounce.300ms="search"
                        placeholder="Search bundles (e.g. 1GB, SME)..."
                        class="pr-input"
                        style="min-width: 220px;"
                    />
                </div>
            @endif
        </div>

        {{-- TAB 1: DATA BUNDLES --}}
        @if($activeTab === 'data')
            <div class="pr-panel">
                <div class="pr-panel-header">
                    <div>
                        <h3 style="font-size: 1rem; font-weight: 800; color: #111827; margin: 0;" class="dark:text-white">
                            Data Bundle Wholesale Rates
                        </h3>
                        <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.25rem 0 0 0;" class="dark:text-gray-400">
                            Exact wholesale amount debited from your store wallet per plan tier.
                        </p>
                    </div>
                    <span class="pr-chip">{{ $dataPlans->count() }} {{ \Illuminate\Support\Str::plural('Bundle', $dataPlans->count()) }}</span>
                </div>

                <div class="pr-desktop-table-wrap">
                    <table class="pr-table">
                        <thead>
                            <tr>
                                <th>Network &amp; Type</th>
                                <th>Plan Name</th>
                                <th>Validity</th>
                                @foreach($visiblePlans as $tierPlan)
                                    @php $isColCurrent = $currentPlan && $currentPlan->id === $tierPlan->id; @endphp
                                    <th class="{{ $isColCurrent ? 'is-current-col' : '' }}">
                                        {{ $tierPlan->name }} Rate
                                        @if($isColCurrent)
                                            <span class="pr-chip pr-chip-amber" style="margin-left: 0.375rem; text-transform: none;">Your Rate</span>
                                        @endif
                                    </th>
                                @endforeach
                            </tr>
                        </thead>
                        <tbody>
                            @forelse($dataPlans as $plan)
                                <tr>
                                    <td>
                                        <div style="display: flex; align-items: center; gap: 0.375rem;">
                                            <span class="pr-chip">{{ $plan['network'] }}</span>
                                            <span class="pr-chip">{{ $plan['data_type'] }}</span>
                                        </div>
                                    </td>
                                    <td style="font-weight: 700; color: #111827;" class="dark:text-white">
                                        {{ $plan['name'] }}
                                    </td>
                                    <td style="color: #6b7280; font-size: 0.8125rem;" class="dark:text-gray-400">
                                        {{ $plan['validity'] }}
                                    </td>
                                    @foreach($visiblePlans as $tierPlan)
                                        @php
                                            $isColCurrent = $currentPlan && $currentPlan->id === $tierPlan->id;
                                            $tierRate = (float) ($plan['rates'][$tierPlan->id] ?? $plan['starter_rate']);
                                            $tierSavings = max(0, round($plan['starter_rate'] - $tierRate, 2));
                                        @endphp
                                        <td class="{{ $isColCurrent ? 'is-current-col' : '' }}">
                                            <span class="pr-num">₦{{ number_format($tierRate, 2) }}</span>
                                            @if(!$isColCurrent && strtolower((string) $tierPlan->slug) === 'pro' && $tierSavings > 0 && !$isProOrHigher)
                                                <span class="pr-chip pr-chip-green" style="margin-left: 0.375rem;">
                                                    Save ₦{{ number_format($tierSavings, 2) }}
                                                </span>
                                            @endif
                                        </td>
                                    @endforeach
                                </tr>
                            @empty
                                <tr>
                                    <td colspan="{{ 3 + $visiblePlans->count() }}" style="text-align: center; padding: 3rem 1rem; color: #6b7280;">
                                        No data plans found matching your filter.
                                    </td>
                                </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>

                {{-- MOBILE LIST --}}
                <div class="pr-mobile-list">
                    @forelse($dataPlans as $plan)
                        <div class="pr-mobile-item">
                            <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem;">
                                <div>
                                    <div style="font-weight: 700; font-size: 0.9375rem; color: #111827;" class="dark:text-white">
                                        {{ $plan['name'] }}
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 0.375rem; margin-top: 0.25rem; flex-wrap: wrap;">
                                        <span class="pr-chip">{{ $plan['network'] }}</span>
                                        <span class="pr-chip">{{ $plan['data_type'] }}</span>
                                    </div>
                                </div>
                                <span style="font-size: 0.75rem; color: #6b7280; white-space: nowrap;">{{ $plan['validity'] }}</span>
                            </div>

                            <div class="pr-mobile-tier-grid">
                                @foreach($visiblePlans as $tierPlan)
                                    @php
                                        $isColCurrent = $currentPlan && $currentPlan->id === $tierPlan->id;
                                        $tierRate = (float) ($plan['rates'][$tierPlan->id] ?? $plan['starter_rate']);
                                    @endphp
                                    <div class="pr-mobile-tier-box {{ $isColCurrent ? 'is-current' : '' }}">
                                        <div style="font-size: 0.6875rem; font-weight: 600; color: #6b7280; text-transform: uppercase;">
                                            {{ $tierPlan->name }} {{ $isColCurrent ? '• You' : '' }}
                                        </div>
                                        <div class="pr-num" style="font-size: 0.875rem; margin-top: 0.125rem;">
                                            ₦{{ number_format($tierRate, 2) }}
                                        </div>
                                    </div>
                                @endforeach
                            </div>
                        </div>
                    @empty
                        <div style="text-align: center; padding: 2.5rem 1rem; color: #6b7280; font-size: 0.875rem;">
                            No data plans found matching your filter.
                        </div>
                    @endforelse
                </div>
            </div>
        @endif

        {{-- TAB 2: AIRTIME DISCOUNTS --}}
        @if($activeTab === 'airtime')
            <div class="pr-panel">
                <div class="pr-panel-header">
                    <div>
                        <h3 style="font-size: 1rem; font-weight: 800; color: #111827; margin: 0;" class="dark:text-white">
                            Airtime Wholesale Purchase Discounts
                        </h3>
                        <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.25rem 0 0 0;" class="dark:text-gray-400">
                            Percentage deducted from face value when your store purchases airtime.
                        </p>
                    </div>
                    <span class="pr-chip pr-chip-amber">Instant Discount</span>
                </div>

                <div class="pr-desktop-table-wrap">
                    <table class="pr-table">
                        <thead>
                            <tr>
                                <th>Network</th>
                                @foreach($visiblePlans as $tierPlan)
                                    @php $isColCurrent = $currentPlan && $currentPlan->id === $tierPlan->id; @endphp
                                    <th class="{{ $isColCurrent ? 'is-current-col' : '' }}">
                                        {{ $tierPlan->name }} Discount
                                        @if($isColCurrent)
                                            <span class="pr-chip pr-chip-amber" style="margin-left: 0.375rem; text-transform: none;">Your Rate</span>
                                        @endif
                                    </th>
                                @endforeach
                            </tr>
                        </thead>
                        <tbody>
                            @foreach($airtimeDiscounts as $airtime)
                                <tr>
                                    <td style="font-weight: 700; color: #111827;" class="dark:text-white">
                                        {{ $airtime['network'] }}
                                    </td>
                                    @foreach($visiblePlans as $tierPlan)
                                        @php
                                            $isColCurrent = $currentPlan && $currentPlan->id === $tierPlan->id;
                                            $tierDisc = (float) ($airtime['discounts'][$tierPlan->id] ?? $airtime['starter_discount']);
                                            $extraDisc = max(0, round($tierDisc - $airtime['starter_discount'], 2));
                                        @endphp
                                        <td class="{{ $isColCurrent ? 'is-current-col' : '' }}">
                                            <span class="pr-num">{{ number_format($tierDisc, 2) }}%</span>
                                            @if(!$isColCurrent && strtolower((string) $tierPlan->slug) === 'pro' && $extraDisc > 0 && !$isProOrHigher)
                                                <span class="pr-chip pr-chip-green" style="margin-left: 0.375rem;">
                                                    +{{ number_format($extraDisc, 2) }}% Extra Margin
                                                </span>
                                            @endif
                                        </td>
                                    @endforeach
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>

                <div class="pr-mobile-list">
                    @foreach($airtimeDiscounts as $airtime)
                        <div class="pr-mobile-item">
                            <div style="font-weight: 700; font-size: 0.9375rem; color: #111827;" class="dark:text-white">
                                {{ $airtime['network'] }}
                            </div>
                            <div class="pr-mobile-tier-grid">
                                @foreach($visiblePlans as $tierPlan)
                                    @php
                                        $isColCurrent = $currentPlan && $currentPlan->id === $tierPlan->id;
                                        $tierDisc = (float) ($airtime['discounts'][$tierPlan->id] ?? $airtime['starter_discount']);
                                    @endphp
                                    <div class="pr-mobile-tier-box {{ $isColCurrent ? 'is-current' : '' }}">
                                        <div style="font-size: 0.6875rem; font-weight: 600; color: #6b7280; text-transform: uppercase;">
                                            {{ $tierPlan->name }} {{ $isColCurrent ? '• You' : '' }}
                                        </div>
                                        <div class="pr-num" style="font-size: 0.875rem; margin-top: 0.125rem;">
                                            {{ number_format($tierDisc, 2) }}%
                                        </div>
                                    </div>
                                @endforeach
                            </div>
                        </div>
                    @endforeach
                </div>
            </div>
        @endif

        {{-- TAB 3: IDENTITY SERVICES --}}
        @if($activeTab === 'identity' || $activeTab === 'utilities')
            <div class="pr-panel">
                <div class="pr-panel-header">
                    <div>
                        <h3 style="font-size: 1rem; font-weight: 800; color: #111827; margin: 0;" class="dark:text-white">
                            Identity Verification Services &amp; Official Printable Slips
                        </h3>
                        <p style="font-size: 0.8125rem; color: #6b7280; margin: 0.25rem 0 0 0;" class="dark:text-gray-400">
                            Flat wholesale cost per verified NIN or BVN document slip generated across all tiers.
                        </p>
                    </div>
                    <span class="pr-chip">Flat Rate Across Plans</span>
                </div>

                <div class="pr-desktop-table-wrap">
                    <table class="pr-table">
                        <thead>
                            <tr>
                                <th>Identity Service</th>
                                <th>Printable Slip / Document</th>
                                <th>Wholesale Cost</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach($this->identityServicesList as $item)
                                @php
                                    $isNin = str_contains(strtolower($item['service_name']), 'nin');
                                @endphp
                                <tr>
                                    <td>
                                        <span class="pr-chip {{ $isNin ? 'pr-chip-green' : 'pr-chip-amber' }}">
                                            {{ $item['service_name'] }}
                                        </span>
                                    </td>
                                    <td style="font-weight: 700; color: #111827;" class="dark:text-white">
                                        {{ $item['name'] }}
                                    </td>
                                    <td>
                                        <span class="pr-num">₦{{ number_format($item['wholesale_cost'], 2) }}</span>
                                    </td>
                                    <td style="color: #6b7280; font-size: 0.8125rem;" class="dark:text-gray-400">
                                        {{ $item['description'] }}
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>

                <div class="pr-mobile-list">
                    @foreach($this->identityServicesList as $item)
                        @php
                            $isNin = str_contains(strtolower($item['service_name']), 'nin');
                        @endphp
                        <div class="pr-mobile-item">
                            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
                                <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                                    <span class="pr-chip {{ $isNin ? 'pr-chip-green' : 'pr-chip-amber' }}">
                                        {{ $item['service_name'] }}
                                    </span>
                                    <span style="font-weight: 700; color: #111827;" class="dark:text-white">
                                        {{ $item['name'] }}
                                    </span>
                                </div>
                                <span class="pr-num">₦{{ number_format($item['wholesale_cost'], 2) }}</span>
                            </div>
                            <div style="font-size: 0.8125rem; color: #6b7280;" class="dark:text-gray-400">
                                {{ $item['description'] }}
                            </div>
                        </div>
                    @endforeach
                </div>

                @if($this->additionalIdentityServices->isNotEmpty())
                    <div style="padding: 1rem 1.5rem; border-top: 1px solid #e5e7eb; background-color: #f9fafb;" class="dark:bg-gray-800/50 dark:border-gray-800">
                        <h4 class="pr-eyebrow" style="margin-bottom: 0.75rem;">Other Identity &amp; Modification Services</h4>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.75rem;">
                            @foreach($this->additionalIdentityServices as $svc)
                                <div class="pr-mini-tile dark:bg-gray-900" style="background-color: #ffffff;">
                                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
                                        <span style="font-weight: 700; font-size: 0.875rem; color: #111827;" class="dark:text-white">
                                            {{ $svc->name }}
                                        </span>
                                        <span class="pr-chip pr-chip-green">Available</span>
                                    </div>
                                    <span style="font-size: 0.75rem; color: #6b7280;" class="dark:text-gray-400">
                                        {{ $svc->description }}
                                    </span>
                                </div>
                            @endforeach
                        </div>
                    </div>
                @endif
            </div>
        @endif

        {{-- ENTERPRISE CUSTOM RATES CALLOUT (HIDDEN FROM ENTERPRISE TENANTS, NO ENTERPRISE RATES EXPOSED) --}}
        @if(!$isEnterprise)
            <div class="pr-card" style="flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.25rem 1.75rem;">
                <div>
                    <div style="font-size: 0.9375rem; font-weight: 700; color: #111827;" class="dark:text-white">
                        Need High-Volume or Enterprise Custom Rates?
                    </div>
                    <div style="font-size: 0.8125rem; color: #6b7280; margin-top: 0.25rem;" class="dark:text-gray-400">
                        Processing high monthly volume or connecting via direct API? Contact our team for tailored Enterprise pricing.
                    </div>
                </div>
                <a
                    href="https://wa.me/2347011507950?text={{ urlencode('Hello AffanHub Sales, I am interested in Enterprise Wholesale Rates for my store: ' . ($tenant?->name ?? 'Store')) }}"
                    target="_blank"
                    class="pr-dark-btn"
                >
                    Contact Sales &rarr;
                </a>
            </div>
        @endif
    </div>
</x-filament-panels::page>
