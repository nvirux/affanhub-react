<?php

use App\Filament\Merchant\Pages\WholesaleRates;
use App\Filament\Merchant\Resources\StoreAirtimeDiscountResource\Pages\ListStoreAirtimeDiscounts;
use App\Filament\Merchant\Resources\StoreDataPlanResource\Pages\ListStoreDataPlans;
use App\Filament\Merchant\Resources\StoreSlipResource\Pages\ListStoreSlips;
use App\Models\DataPlan;
use App\Models\DataType;
use App\Models\Network;
use App\Models\Owner;
use App\Models\Plan;
use App\Models\PlanDataPrice;
use App\Models\Store;
use App\Models\Subscription;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->owner = Owner::create([
        'name' => 'Wholesale Merchant',
        'email' => 'wholesale@example.com',
        'phone' => '08012345678',
        'email_verified_at' => now(),
        'password' => bcrypt('password'),
    ]);

    $this->store = Store::create([
        'name' => 'Rates Demo Store',
        'owner_id' => $this->owner->id,
    ]);

    $this->store->members()->syncWithoutDetaching([
        $this->owner->id => ['role' => 'owner'],
    ]);

    $starter = Plan::firstOrCreate(
        ['slug' => 'starter'],
        [
            'name' => 'Starter',
            'price_monthly' => 0.00,
            'is_active' => true,
        ]
    );

    Filament::setCurrentPanel(Filament::getPanel('merchant'));
    $this->actingAs($this->owner, 'owner');
    Filament::setTenant($this->store);
});

test('merchant can view wholesale rates page with data plans and pricing', function () {
    $starterPlan = Plan::where('slug', 'starter')->first();

    $proPlan = Plan::firstOrCreate(
        ['slug' => 'pro'],
        [
            'name' => 'Pro',
            'price_monthly' => 5000.00,
            'is_active' => true,
        ]
    );

    $network = Network::create([
        'name' => 'MTN',
        'slug' => 'mtn',
        'is_active' => true,
    ]);

    $dataType = DataType::create([
        'name' => 'SME',
        'slug' => 'sme',
        'is_active' => true,
    ]);

    $dataPlan = DataPlan::create([
        'network_id' => $network->id,
        'data_type_id' => $dataType->id,
        'name' => 'MTN 1GB SME',
        'plan_code' => 'mtn-1gb-sme',
        'size_mb' => 1024,
        'validity' => '30 Days',
        'cost_price' => 205.00,
        'selling_price' => 225.00,
        'default_retail_price' => 260.00,
        'is_active' => true,
    ]);

    PlanDataPrice::create([
        'plan_id' => $starterPlan->id,
        'data_plan_id' => $dataPlan->id,
        'wholesale_price' => 225.00,
    ]);

    PlanDataPrice::create([
        'plan_id' => $proPlan->id,
        'data_plan_id' => $dataPlan->id,
        'wholesale_price' => 215.00,
    ]);

    Livewire::test(WholesaleRates::class)
        ->assertSuccessful()
        ->assertSee('Pricing & Wholesale Rates')
        ->assertSee('MTN 1GB SME')
        ->assertSee('225.00')
        ->assertSee('215.00');
});

test('merchant can switch tabs on wholesale rates page', function () {
    Livewire::test(WholesaleRates::class)
        ->assertSet('activeTab', 'data')
        ->call('selectTab', 'airtime')
        ->assertSet('activeTab', 'airtime')
        ->assertSee('Airtime Wholesale Purchase Discounts')
        ->call('selectTab', 'identity')
        ->assertSet('activeTab', 'identity')
        ->assertSee('Identity Verification Services');
});

test('wholesale rates page respects tab query parameter', function () {
    Livewire::withQueryParams(['tab' => 'airtime'])
        ->test(WholesaleRates::class)
        ->assertSet('activeTab', 'airtime')
        ->assertSee('Airtime Wholesale Purchase Discounts');

    Livewire::withQueryParams(['tab' => 'identity'])
        ->test(WholesaleRates::class)
        ->assertSet('activeTab', 'identity')
        ->assertSee('Identity Verification Services');
});

test('pricing-rates route is active and legacy wholesale-rates redirects cleanly', function () {
    $url = WholesaleRates::getUrl(['tab' => 'airtime']);
    expect($url)->toContain('/pricing-rates');

    $this->get($url)->assertSuccessful();

    $legacyUrl = str_replace('/pricing-rates', '/wholesale-rates', $url);
    $response = $this->get($legacyUrl);
    $response->assertStatus(301);
    expect($response->headers->get('Location'))->toBe($url);
});

test('enterprise pricing is hidden for starter and pro stores but visible for enterprise stores', function () {
    $starterPlan = Plan::where('slug', 'starter')->first();

    $proPlan = Plan::firstOrCreate(
        ['slug' => 'pro'],
        ['name' => 'Pro', 'price_monthly' => 5000.00, 'is_active' => true]
    );

    $enterprisePlan = Plan::firstOrCreate(
        ['slug' => 'enterprise'],
        ['name' => 'Enterprise', 'price_monthly' => null, 'is_active' => true, 'is_self_serve' => false]
    );

    $network = Network::create([
        'name' => 'MTN',
        'slug' => 'mtn',
        'is_active' => true,
    ]);

    $dataType = DataType::create([
        'name' => 'SME',
        'slug' => 'sme',
        'is_active' => true,
    ]);

    $dataPlan = DataPlan::create([
        'network_id' => $network->id,
        'data_type_id' => $dataType->id,
        'name' => 'MTN 1GB SME',
        'plan_code' => 'mtn-1gb-sme-ent',
        'size_mb' => 1024,
        'validity' => '30 Days',
        'cost_price' => 200.00,
        'selling_price' => 225.00,
        'default_retail_price' => 260.00,
        'is_active' => true,
    ]);

    PlanDataPrice::create(['plan_id' => $starterPlan->id, 'data_plan_id' => $dataPlan->id, 'wholesale_price' => 225.00]);
    PlanDataPrice::create(['plan_id' => $proPlan->id, 'data_plan_id' => $dataPlan->id, 'wholesale_price' => 215.00]);
    PlanDataPrice::create(['plan_id' => $enterprisePlan->id, 'data_plan_id' => $dataPlan->id, 'wholesale_price' => 208.00]);

    // 1. Starter store: sees Starter & Pro, hides Enterprise
    Livewire::test(WholesaleRates::class)
        ->assertSuccessful()
        ->assertSee('Starter Rate')
        ->assertSee('Pro Rate')
        ->assertSee('225.00')
        ->assertSee('215.00')
        ->assertDontSee('Enterprise Rate')
        ->assertDontSee('208.00');

    // 2. Pro store: sees Starter & Pro, hides Enterprise
    $subscription = Subscription::create([
        'store_id' => $this->store->id,
        'plan_id' => $proPlan->id,
        'price' => 5000.00,
        'billing_interval' => 'month',
        'status' => 'active',
        'starts_at' => now(),
        'ends_at' => now()->addMonth(),
    ]);
    $this->store->refresh();

    Livewire::test(WholesaleRates::class)
        ->assertSuccessful()
        ->assertSee('Starter Rate')
        ->assertSee('Pro Rate')
        ->assertDontSee('Enterprise Rate')
        ->assertDontSee('208.00');

    // 3. Enterprise store: sees Starter, Pro, AND Enterprise
    $subscription->update(['plan_id' => $enterprisePlan->id]);
    $this->store->refresh();

    Livewire::test(WholesaleRates::class)
        ->assertSuccessful()
        ->assertSee('Starter Rate')
        ->assertSee('Pro Rate')
        ->assertSee('Enterprise Rate')
        ->assertSee('208.00')
        ->assertSee('Enterprise VIP Active');
});

test('merchant pricing resource pages link to pricing-rates without route errors', function () {
    $this->get(ListStoreDataPlans::getUrl())->assertSuccessful()->assertSee('/pricing-rates?tab=data');
    $this->get(ListStoreAirtimeDiscounts::getUrl())->assertSuccessful()->assertSee('/pricing-rates?tab=airtime');
    $this->get(ListStoreSlips::getUrl())->assertSuccessful()->assertSee('/pricing-rates?tab=identity');
});
