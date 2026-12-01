<?php

namespace App\Filament\Merchant\Pages;

use App\Models\AirtimeDiscount;
use App\Models\DataPlan;
use App\Models\Network;
use App\Models\Plan;
use App\Models\PlanAirtimeDiscount;
use App\Models\PlanDataPrice;
use App\Models\PlatformSetting;
use App\Models\Service;
use App\Models\Slip;
use App\Models\Subscription;
use BackedEnum;
use Filament\Facades\Filament;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use Illuminate\Support\Collection;
use Livewire\Attributes\Url;
use UnitEnum;

class WholesaleRates extends Page
{
    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedTag;

    protected static string|UnitEnum|null $navigationGroup = null;

    protected static ?string $slug = 'pricing-rates';

    protected static ?string $title = 'Pricing & Wholesale Rates';

    protected static ?string $navigationLabel = 'Pricing & Rates';

    protected static ?int $navigationSort = 2;

    protected string $view = 'filament.merchant.pages.wholesale-rates';

    #[Url(as: 'tab')]
    public string $activeTab = 'data'; // 'data', 'airtime', 'identity', 'utilities'

    public string $search = '';

    public string $selectedNetwork = 'all';

    public function mount(): void
    {
        $tab = request()->query('tab');
        if ($tab && in_array($tab, ['data', 'airtime', 'identity', 'utilities'], true)) {
            $this->activeTab = $tab;
        }
    }

    public function selectTab(string $tab): void
    {
        $this->activeTab = $tab;
    }

    public function getActiveSubscriptionProperty(): ?Subscription
    {
        $tenant = Filament::getTenant();

        return $tenant?->activeSubscription;
    }

    public function getCurrentPlanProperty(): ?Plan
    {
        $subscription = $this->activeSubscription;

        if ($subscription && $subscription->plan) {
            return $subscription->plan;
        }

        return Plan::where('slug', 'starter')->first() ?? Plan::first();
    }

    public function getIsEnterpriseProperty(): bool
    {
        return strtolower((string) ($this->currentPlan?->slug ?? 'starter')) === 'enterprise';
    }

    public function getIsProOrHigherProperty(): bool
    {
        $slug = strtolower((string) ($this->currentPlan?->slug ?? 'starter'));

        return in_array($slug, ['pro', 'enterprise'], true);
    }

    /**
     * Plans visible on this page: show Starter, Pro (and any active non-enterprise plans),
     * and show Enterprise pricing ONLY if the active store is on the Enterprise plan.
     *
     * @return Collection<int, Plan>
     */
    public function getVisiblePlansProperty(): Collection
    {
        $isEnterprise = $this->isEnterprise;

        return Plan::where('is_active', true)
            ->get()
            ->filter(fn (Plan $plan) => strtolower((string) $plan->slug) !== 'enterprise' || $isEnterprise)
            ->sortBy(fn (Plan $plan) => match (strtolower((string) $plan->slug)) {
                'starter' => 1,
                'pro' => 2,
                'enterprise' => 3,
                default => 100 + $plan->id,
            })
            ->values();
    }

    public function getStarterPlanProperty(): ?Plan
    {
        return Plan::where('slug', 'starter')->first();
    }

    public function getProPlanProperty(): ?Plan
    {
        return Plan::where('slug', 'pro')->first();
    }

    public function getNetworksProperty(): Collection
    {
        return Network::where('is_active', true)->orderBy('sort_order')->get();
    }

    public function getDataPlansCountProperty(): int
    {
        return DataPlan::where('is_active', true)->count();
    }

    public function getDataPlansListProperty(): Collection
    {
        $visiblePlans = $this->visiblePlans;
        $currentPlan = $this->currentPlan;
        $starterPlan = $visiblePlans->firstWhere('slug', 'starter') ?? $this->starterPlan;

        $query = DataPlan::with(['network', 'dataType'])
            ->where('is_active', true);

        if ($this->selectedNetwork !== 'all') {
            $query->where('network_id', $this->selectedNetwork);
        }

        if (filled($this->search)) {
            $term = strtolower(trim($this->search));
            $query->where(function ($q) use ($term) {
                $q->where('name', 'like', "%{$term}%")
                    ->orWhereHas('network', fn ($nq) => $nq->where('name', 'like', "%{$term}%"))
                    ->orWhereHas('dataType', fn ($dq) => $dq->where('name', 'like', "%{$term}%"));
            });
        }

        $planIds = $visiblePlans->pluck('id')->all();
        $planPricesByPlan = PlanDataPrice::whereIn('plan_id', $planIds)
            ->get()
            ->groupBy('plan_id')
            ->map(fn (Collection $items) => $items->pluck('wholesale_price', 'data_plan_id'));

        return $query->get()->map(function (DataPlan $plan) use ($visiblePlans, $planPricesByPlan, $currentPlan, $starterPlan) {
            $baseWholesale = (float) ($plan->selling_price ?? $plan->default_retail_price ?? $plan->cost_price ?? 0.0);
            $vendorCost = (float) ($plan->cost_price ?? 0.0);

            $rates = [];
            foreach ($visiblePlans as $tierPlan) {
                $slug = strtolower((string) $tierPlan->slug);
                $rawPrice = $planPricesByPlan->get($tierPlan->id)?->get($plan->id);

                $wholesale = ($rawPrice !== null && (float) $rawPrice > 0)
                    ? (float) $rawPrice
                    : $baseWholesale;

                if ($vendorCost > 0) {
                    $floorWholesale = round($vendorCost + $plan->getMinProfitFloor($slug), 2);
                    $wholesale = max($wholesale, $floorWholesale);
                }

                $rates[$tierPlan->id] = $wholesale;
            }

            $starterRate = $starterPlan && isset($rates[$starterPlan->id])
                ? $rates[$starterPlan->id]
                : $baseWholesale;

            $activeRate = $currentPlan && isset($rates[$currentPlan->id])
                ? $rates[$currentPlan->id]
                : $starterRate;

            $proPlan = $visiblePlans->firstWhere('slug', 'pro');
            $proRate = $proPlan && isset($rates[$proPlan->id]) ? $rates[$proPlan->id] : $starterRate;

            return [
                'id' => $plan->id,
                'name' => $plan->name,
                'network' => $plan->network?->name ?? 'Unknown',
                'network_id' => $plan->network_id,
                'data_type' => $plan->dataType?->name ?? 'Standard',
                'validity' => $plan->validity ?? '30 Days',
                'rates' => $rates,
                'starter_rate' => $starterRate,
                'pro_rate' => $proRate,
                'active_rate' => $activeRate,
                'savings' => max(0, round($starterRate - $proRate, 2)),
            ];
        });
    }

    public function getAirtimeDiscountsListProperty(): Collection
    {
        $visiblePlans = $this->visiblePlans;
        $currentPlan = $this->currentPlan;
        $starterPlan = $visiblePlans->firstWhere('slug', 'starter') ?? $this->starterPlan;

        $networks = Network::where('is_active', true)->orderBy('sort_order')->get();
        $discounts = AirtimeDiscount::where('is_active', true)->get()->keyBy('network_id');
        $minAirtimeProfitPercent = (float) PlatformSetting::get('vtu_min_airtime_profit_percent', 0.50);

        $planIds = $visiblePlans->pluck('id')->all();
        $planDiscountsByPlan = PlanAirtimeDiscount::whereIn('plan_id', $planIds)
            ->get()
            ->groupBy('plan_id')
            ->map(fn (Collection $items) => $items->pluck('wholesale_discount', 'network_id'));

        return $networks->map(function (Network $network) use ($discounts, $visiblePlans, $planDiscountsByPlan, $currentPlan, $starterPlan, $minAirtimeProfitPercent) {
            $global = $discounts->get($network->id);
            $globalBuyDiscount = $global ? (float) $global->buy_discount : 3.00;
            $baseDiscount = $global ? (float) $global->default_merchant_discount : 2.00;
            $maxAllowedDiscount = max(0.0, round($globalBuyDiscount - $minAirtimeProfitPercent, 2));

            $tierDiscounts = [];
            foreach ($visiblePlans as $tierPlan) {
                $rawDisc = $planDiscountsByPlan->get($tierPlan->id)?->get($network->id);
                $effectiveDisc = $rawDisc !== null ? (float) $rawDisc : $baseDiscount;
                $tierDiscounts[$tierPlan->id] = min($effectiveDisc, $maxAllowedDiscount);
            }

            $starterDisc = $starterPlan && isset($tierDiscounts[$starterPlan->id])
                ? $tierDiscounts[$starterPlan->id]
                : min($baseDiscount, $maxAllowedDiscount);

            $activeDisc = $currentPlan && isset($tierDiscounts[$currentPlan->id])
                ? $tierDiscounts[$currentPlan->id]
                : $starterDisc;

            $proPlan = $visiblePlans->firstWhere('slug', 'pro');
            $proDisc = $proPlan && isset($tierDiscounts[$proPlan->id]) ? $tierDiscounts[$proPlan->id] : $starterDisc;

            return [
                'network' => $network->name,
                'discounts' => $tierDiscounts,
                'starter_discount' => $starterDisc,
                'pro_discount' => $proDisc,
                'active_discount' => $activeDisc,
                'extra_discount' => max(0, round($proDisc - $starterDisc, 2)),
            ];
        });
    }

    public function getMaxActiveAirtimeDiscountProperty(): float
    {
        return (float) ($this->airtimeDiscountsList->max('active_discount') ?? 0.0);
    }

    public function getIdentityServicesListProperty(): Collection
    {
        return Slip::with('service')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get()
            ->map(function (Slip $slip) {
                $serviceName = $slip->service?->name ?? (in_array($slip->slug, ['basic', 'advance', 'plastic']) ? 'BVN Verification' : 'NIN Verification');

                return [
                    'id' => $slip->id,
                    'service_name' => $serviceName,
                    'name' => $slip->name,
                    'badge' => $slip->badge ?? 'Official Slip',
                    'wholesale_cost' => (float) ($slip->selling_price ?? $slip->cost_price ?? 0.0),
                    'description' => $slip->description ?? 'Official identity verification document slip',
                    'features' => (array) ($slip->features ?? []),
                ];
            });
    }

    public function getAdditionalIdentityServicesProperty(): Collection
    {
        return Service::whereIn('key', ['nin_modification', 'bvn_modification', 'nin_validation', 'ipe_clearance'])
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get();
    }

    public function getUtilityServicesListProperty(): Collection
    {
        return $this->identityServicesList;
    }
}
