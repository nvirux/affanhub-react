import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
import wholesaleRates from './wholesale-rates'
/**
* @see \App\Filament\Merchant\Pages\Billing::__invoke
 * @see app/Filament/Merchant/Pages/Billing.php:7
 * @route '//merchant.localhost/{tenant}/billing'
 */
export const billing = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: billing.url(args, options),
    method: 'get',
})

billing.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/billing',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\Billing::__invoke
 * @see app/Filament/Merchant/Pages/Billing.php:7
 * @route '//merchant.localhost/{tenant}/billing'
 */
billing.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return billing.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\Billing::__invoke
 * @see app/Filament/Merchant/Pages/Billing.php:7
 * @route '//merchant.localhost/{tenant}/billing'
 */
billing.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: billing.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\Billing::__invoke
 * @see app/Filament/Merchant/Pages/Billing.php:7
 * @route '//merchant.localhost/{tenant}/billing'
 */
billing.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: billing.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\Billing::__invoke
 * @see app/Filament/Merchant/Pages/Billing.php:7
 * @route '//merchant.localhost/{tenant}/billing'
 */
    const billingForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: billing.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\Billing::__invoke
 * @see app/Filament/Merchant/Pages/Billing.php:7
 * @route '//merchant.localhost/{tenant}/billing'
 */
        billingForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: billing.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\Billing::__invoke
 * @see app/Filament/Merchant/Pages/Billing.php:7
 * @route '//merchant.localhost/{tenant}/billing'
 */
        billingForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: billing.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    billing.form = billingForm
/**
* @see \App\Filament\Merchant\Pages\Dashboard::__invoke
 * @see app/Filament/Merchant/Pages/Dashboard.php:7
 * @route '//merchant.localhost/{tenant}'
 */
export const dashboard = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(args, options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\Dashboard::__invoke
 * @see app/Filament/Merchant/Pages/Dashboard.php:7
 * @route '//merchant.localhost/{tenant}'
 */
dashboard.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return dashboard.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\Dashboard::__invoke
 * @see app/Filament/Merchant/Pages/Dashboard.php:7
 * @route '//merchant.localhost/{tenant}'
 */
dashboard.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\Dashboard::__invoke
 * @see app/Filament/Merchant/Pages/Dashboard.php:7
 * @route '//merchant.localhost/{tenant}'
 */
dashboard.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\Dashboard::__invoke
 * @see app/Filament/Merchant/Pages/Dashboard.php:7
 * @route '//merchant.localhost/{tenant}'
 */
    const dashboardForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: dashboard.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\Dashboard::__invoke
 * @see app/Filament/Merchant/Pages/Dashboard.php:7
 * @route '//merchant.localhost/{tenant}'
 */
        dashboardForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: dashboard.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\Dashboard::__invoke
 * @see app/Filament/Merchant/Pages/Dashboard.php:7
 * @route '//merchant.localhost/{tenant}'
 */
        dashboardForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: dashboard.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    dashboard.form = dashboardForm
/**
* @see \App\Filament\Merchant\Pages\Domains::__invoke
 * @see app/Filament/Merchant/Pages/Domains.php:7
 * @route '//merchant.localhost/{tenant}/domains'
 */
export const domains = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: domains.url(args, options),
    method: 'get',
})

domains.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/domains',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\Domains::__invoke
 * @see app/Filament/Merchant/Pages/Domains.php:7
 * @route '//merchant.localhost/{tenant}/domains'
 */
domains.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return domains.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\Domains::__invoke
 * @see app/Filament/Merchant/Pages/Domains.php:7
 * @route '//merchant.localhost/{tenant}/domains'
 */
domains.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: domains.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\Domains::__invoke
 * @see app/Filament/Merchant/Pages/Domains.php:7
 * @route '//merchant.localhost/{tenant}/domains'
 */
domains.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: domains.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\Domains::__invoke
 * @see app/Filament/Merchant/Pages/Domains.php:7
 * @route '//merchant.localhost/{tenant}/domains'
 */
    const domainsForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: domains.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\Domains::__invoke
 * @see app/Filament/Merchant/Pages/Domains.php:7
 * @route '//merchant.localhost/{tenant}/domains'
 */
        domainsForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: domains.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\Domains::__invoke
 * @see app/Filament/Merchant/Pages/Domains.php:7
 * @route '//merchant.localhost/{tenant}/domains'
 */
        domainsForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: domains.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    domains.form = domainsForm
/**
* @see \App\Filament\Merchant\Pages\HelpFaq::__invoke
 * @see app/Filament/Merchant/Pages/HelpFaq.php:7
 * @route '//merchant.localhost/{tenant}/help-faq'
 */
export const helpFaq = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: helpFaq.url(args, options),
    method: 'get',
})

helpFaq.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/help-faq',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\HelpFaq::__invoke
 * @see app/Filament/Merchant/Pages/HelpFaq.php:7
 * @route '//merchant.localhost/{tenant}/help-faq'
 */
helpFaq.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return helpFaq.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\HelpFaq::__invoke
 * @see app/Filament/Merchant/Pages/HelpFaq.php:7
 * @route '//merchant.localhost/{tenant}/help-faq'
 */
helpFaq.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: helpFaq.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\HelpFaq::__invoke
 * @see app/Filament/Merchant/Pages/HelpFaq.php:7
 * @route '//merchant.localhost/{tenant}/help-faq'
 */
helpFaq.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: helpFaq.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\HelpFaq::__invoke
 * @see app/Filament/Merchant/Pages/HelpFaq.php:7
 * @route '//merchant.localhost/{tenant}/help-faq'
 */
    const helpFaqForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: helpFaq.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\HelpFaq::__invoke
 * @see app/Filament/Merchant/Pages/HelpFaq.php:7
 * @route '//merchant.localhost/{tenant}/help-faq'
 */
        helpFaqForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: helpFaq.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\HelpFaq::__invoke
 * @see app/Filament/Merchant/Pages/HelpFaq.php:7
 * @route '//merchant.localhost/{tenant}/help-faq'
 */
        helpFaqForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: helpFaq.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    helpFaq.form = helpFaqForm
/**
* @see \App\Filament\Merchant\Pages\MobileAppManager::__invoke
 * @see app/Filament/Merchant/Pages/MobileAppManager.php:7
 * @route '//merchant.localhost/{tenant}/mobile-app-manager'
 */
export const mobileAppManager = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mobileAppManager.url(args, options),
    method: 'get',
})

mobileAppManager.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/mobile-app-manager',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\MobileAppManager::__invoke
 * @see app/Filament/Merchant/Pages/MobileAppManager.php:7
 * @route '//merchant.localhost/{tenant}/mobile-app-manager'
 */
mobileAppManager.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return mobileAppManager.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\MobileAppManager::__invoke
 * @see app/Filament/Merchant/Pages/MobileAppManager.php:7
 * @route '//merchant.localhost/{tenant}/mobile-app-manager'
 */
mobileAppManager.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mobileAppManager.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\MobileAppManager::__invoke
 * @see app/Filament/Merchant/Pages/MobileAppManager.php:7
 * @route '//merchant.localhost/{tenant}/mobile-app-manager'
 */
mobileAppManager.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: mobileAppManager.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\MobileAppManager::__invoke
 * @see app/Filament/Merchant/Pages/MobileAppManager.php:7
 * @route '//merchant.localhost/{tenant}/mobile-app-manager'
 */
    const mobileAppManagerForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: mobileAppManager.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\MobileAppManager::__invoke
 * @see app/Filament/Merchant/Pages/MobileAppManager.php:7
 * @route '//merchant.localhost/{tenant}/mobile-app-manager'
 */
        mobileAppManagerForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mobileAppManager.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\MobileAppManager::__invoke
 * @see app/Filament/Merchant/Pages/MobileAppManager.php:7
 * @route '//merchant.localhost/{tenant}/mobile-app-manager'
 */
        mobileAppManagerForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mobileAppManager.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    mobileAppManager.form = mobileAppManagerForm
/**
* @see \App\Filament\Merchant\Pages\PushNotifications::__invoke
 * @see app/Filament/Merchant/Pages/PushNotifications.php:7
 * @route '//merchant.localhost/{tenant}/push-notifications'
 */
export const pushNotifications = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pushNotifications.url(args, options),
    method: 'get',
})

pushNotifications.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/push-notifications',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\PushNotifications::__invoke
 * @see app/Filament/Merchant/Pages/PushNotifications.php:7
 * @route '//merchant.localhost/{tenant}/push-notifications'
 */
pushNotifications.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return pushNotifications.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\PushNotifications::__invoke
 * @see app/Filament/Merchant/Pages/PushNotifications.php:7
 * @route '//merchant.localhost/{tenant}/push-notifications'
 */
pushNotifications.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pushNotifications.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\PushNotifications::__invoke
 * @see app/Filament/Merchant/Pages/PushNotifications.php:7
 * @route '//merchant.localhost/{tenant}/push-notifications'
 */
pushNotifications.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pushNotifications.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\PushNotifications::__invoke
 * @see app/Filament/Merchant/Pages/PushNotifications.php:7
 * @route '//merchant.localhost/{tenant}/push-notifications'
 */
    const pushNotificationsForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pushNotifications.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\PushNotifications::__invoke
 * @see app/Filament/Merchant/Pages/PushNotifications.php:7
 * @route '//merchant.localhost/{tenant}/push-notifications'
 */
        pushNotificationsForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pushNotifications.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\PushNotifications::__invoke
 * @see app/Filament/Merchant/Pages/PushNotifications.php:7
 * @route '//merchant.localhost/{tenant}/push-notifications'
 */
        pushNotificationsForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pushNotifications.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pushNotifications.form = pushNotificationsForm
/**
* @see \App\Filament\Merchant\Pages\ReferralProgram::__invoke
 * @see app/Filament/Merchant/Pages/ReferralProgram.php:7
 * @route '//merchant.localhost/{tenant}/referral-program'
 */
export const referralProgram = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: referralProgram.url(args, options),
    method: 'get',
})

referralProgram.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/referral-program',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\ReferralProgram::__invoke
 * @see app/Filament/Merchant/Pages/ReferralProgram.php:7
 * @route '//merchant.localhost/{tenant}/referral-program'
 */
referralProgram.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return referralProgram.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\ReferralProgram::__invoke
 * @see app/Filament/Merchant/Pages/ReferralProgram.php:7
 * @route '//merchant.localhost/{tenant}/referral-program'
 */
referralProgram.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: referralProgram.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\ReferralProgram::__invoke
 * @see app/Filament/Merchant/Pages/ReferralProgram.php:7
 * @route '//merchant.localhost/{tenant}/referral-program'
 */
referralProgram.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: referralProgram.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\ReferralProgram::__invoke
 * @see app/Filament/Merchant/Pages/ReferralProgram.php:7
 * @route '//merchant.localhost/{tenant}/referral-program'
 */
    const referralProgramForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: referralProgram.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\ReferralProgram::__invoke
 * @see app/Filament/Merchant/Pages/ReferralProgram.php:7
 * @route '//merchant.localhost/{tenant}/referral-program'
 */
        referralProgramForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: referralProgram.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\ReferralProgram::__invoke
 * @see app/Filament/Merchant/Pages/ReferralProgram.php:7
 * @route '//merchant.localhost/{tenant}/referral-program'
 */
        referralProgramForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: referralProgram.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    referralProgram.form = referralProgramForm
/**
* @see \App\Filament\Merchant\Pages\StoreActivityLogs::__invoke
 * @see app/Filament/Merchant/Pages/StoreActivityLogs.php:7
 * @route '//merchant.localhost/{tenant}/activity-logs'
 */
export const activityLogs = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activityLogs.url(args, options),
    method: 'get',
})

activityLogs.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/activity-logs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\StoreActivityLogs::__invoke
 * @see app/Filament/Merchant/Pages/StoreActivityLogs.php:7
 * @route '//merchant.localhost/{tenant}/activity-logs'
 */
activityLogs.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return activityLogs.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\StoreActivityLogs::__invoke
 * @see app/Filament/Merchant/Pages/StoreActivityLogs.php:7
 * @route '//merchant.localhost/{tenant}/activity-logs'
 */
activityLogs.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activityLogs.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\StoreActivityLogs::__invoke
 * @see app/Filament/Merchant/Pages/StoreActivityLogs.php:7
 * @route '//merchant.localhost/{tenant}/activity-logs'
 */
activityLogs.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: activityLogs.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\StoreActivityLogs::__invoke
 * @see app/Filament/Merchant/Pages/StoreActivityLogs.php:7
 * @route '//merchant.localhost/{tenant}/activity-logs'
 */
    const activityLogsForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: activityLogs.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\StoreActivityLogs::__invoke
 * @see app/Filament/Merchant/Pages/StoreActivityLogs.php:7
 * @route '//merchant.localhost/{tenant}/activity-logs'
 */
        activityLogsForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: activityLogs.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\StoreActivityLogs::__invoke
 * @see app/Filament/Merchant/Pages/StoreActivityLogs.php:7
 * @route '//merchant.localhost/{tenant}/activity-logs'
 */
        activityLogsForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: activityLogs.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    activityLogs.form = activityLogsForm
/**
* @see \App\Filament\Merchant\Pages\StoreLayoutSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreLayoutSettings.php:7
 * @route '//merchant.localhost/{tenant}/service-layout'
 */
export const serviceLayout = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: serviceLayout.url(args, options),
    method: 'get',
})

serviceLayout.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/service-layout',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\StoreLayoutSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreLayoutSettings.php:7
 * @route '//merchant.localhost/{tenant}/service-layout'
 */
serviceLayout.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return serviceLayout.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\StoreLayoutSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreLayoutSettings.php:7
 * @route '//merchant.localhost/{tenant}/service-layout'
 */
serviceLayout.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: serviceLayout.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\StoreLayoutSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreLayoutSettings.php:7
 * @route '//merchant.localhost/{tenant}/service-layout'
 */
serviceLayout.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: serviceLayout.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\StoreLayoutSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreLayoutSettings.php:7
 * @route '//merchant.localhost/{tenant}/service-layout'
 */
    const serviceLayoutForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: serviceLayout.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\StoreLayoutSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreLayoutSettings.php:7
 * @route '//merchant.localhost/{tenant}/service-layout'
 */
        serviceLayoutForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: serviceLayout.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\StoreLayoutSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreLayoutSettings.php:7
 * @route '//merchant.localhost/{tenant}/service-layout'
 */
        serviceLayoutForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: serviceLayout.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    serviceLayout.form = serviceLayoutForm
/**
* @see \App\Filament\Merchant\Pages\StoreSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreSettings.php:7
 * @route '//merchant.localhost/{tenant}/settings'
 */
export const settings = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settings.url(args, options),
    method: 'get',
})

settings.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\StoreSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreSettings.php:7
 * @route '//merchant.localhost/{tenant}/settings'
 */
settings.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return settings.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\StoreSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreSettings.php:7
 * @route '//merchant.localhost/{tenant}/settings'
 */
settings.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settings.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\StoreSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreSettings.php:7
 * @route '//merchant.localhost/{tenant}/settings'
 */
settings.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: settings.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\StoreSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreSettings.php:7
 * @route '//merchant.localhost/{tenant}/settings'
 */
    const settingsForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: settings.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\StoreSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreSettings.php:7
 * @route '//merchant.localhost/{tenant}/settings'
 */
        settingsForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: settings.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\StoreSettings::__invoke
 * @see app/Filament/Merchant/Pages/StoreSettings.php:7
 * @route '//merchant.localhost/{tenant}/settings'
 */
        settingsForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: settings.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    settings.form = settingsForm
/**
* @see \App\Filament\Merchant\Pages\StoreWallet::__invoke
 * @see app/Filament/Merchant/Pages/StoreWallet.php:7
 * @route '//merchant.localhost/{tenant}/wallet'
 */
export const wallet = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: wallet.url(args, options),
    method: 'get',
})

wallet.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/wallet',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\StoreWallet::__invoke
 * @see app/Filament/Merchant/Pages/StoreWallet.php:7
 * @route '//merchant.localhost/{tenant}/wallet'
 */
wallet.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return wallet.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\StoreWallet::__invoke
 * @see app/Filament/Merchant/Pages/StoreWallet.php:7
 * @route '//merchant.localhost/{tenant}/wallet'
 */
wallet.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: wallet.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\StoreWallet::__invoke
 * @see app/Filament/Merchant/Pages/StoreWallet.php:7
 * @route '//merchant.localhost/{tenant}/wallet'
 */
wallet.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: wallet.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\StoreWallet::__invoke
 * @see app/Filament/Merchant/Pages/StoreWallet.php:7
 * @route '//merchant.localhost/{tenant}/wallet'
 */
    const walletForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: wallet.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\StoreWallet::__invoke
 * @see app/Filament/Merchant/Pages/StoreWallet.php:7
 * @route '//merchant.localhost/{tenant}/wallet'
 */
        walletForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: wallet.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\StoreWallet::__invoke
 * @see app/Filament/Merchant/Pages/StoreWallet.php:7
 * @route '//merchant.localhost/{tenant}/wallet'
 */
        walletForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: wallet.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    wallet.form = walletForm
/**
* @see \App\Filament\Merchant\Pages\WholesaleRates::__invoke
 * @see app/Filament/Merchant/Pages/WholesaleRates.php:7
 * @route '//merchant.localhost/{tenant}/pricing-rates'
 */
export const pricingRates = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pricingRates.url(args, options),
    method: 'get',
})

pricingRates.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/pricing-rates',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Merchant\Pages\WholesaleRates::__invoke
 * @see app/Filament/Merchant/Pages/WholesaleRates.php:7
 * @route '//merchant.localhost/{tenant}/pricing-rates'
 */
pricingRates.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tenant: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'public_id' in args) {
            args = { tenant: args.public_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tenant: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tenant: typeof args.tenant === 'object'
                ? args.tenant.public_id
                : args.tenant,
                }

    return pricingRates.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Merchant\Pages\WholesaleRates::__invoke
 * @see app/Filament/Merchant/Pages/WholesaleRates.php:7
 * @route '//merchant.localhost/{tenant}/pricing-rates'
 */
pricingRates.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pricingRates.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Merchant\Pages\WholesaleRates::__invoke
 * @see app/Filament/Merchant/Pages/WholesaleRates.php:7
 * @route '//merchant.localhost/{tenant}/pricing-rates'
 */
pricingRates.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pricingRates.url(args, options),
    method: 'head',
})

    /**
* @see \App\Filament\Merchant\Pages\WholesaleRates::__invoke
 * @see app/Filament/Merchant/Pages/WholesaleRates.php:7
 * @route '//merchant.localhost/{tenant}/pricing-rates'
 */
    const pricingRatesForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pricingRates.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Filament\Merchant\Pages\WholesaleRates::__invoke
 * @see app/Filament/Merchant/Pages/WholesaleRates.php:7
 * @route '//merchant.localhost/{tenant}/pricing-rates'
 */
        pricingRatesForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pricingRates.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Filament\Merchant\Pages\WholesaleRates::__invoke
 * @see app/Filament/Merchant/Pages/WholesaleRates.php:7
 * @route '//merchant.localhost/{tenant}/pricing-rates'
 */
        pricingRatesForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pricingRates.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pricingRates.form = pricingRatesForm
const pages = {
    wholesaleRates: Object.assign(wholesaleRates, wholesaleRates),
billing: Object.assign(billing, billing),
dashboard: Object.assign(dashboard, dashboard),
domains: Object.assign(domains, domains),
helpFaq: Object.assign(helpFaq, helpFaq),
mobileAppManager: Object.assign(mobileAppManager, mobileAppManager),
pushNotifications: Object.assign(pushNotifications, pushNotifications),
referralProgram: Object.assign(referralProgram, referralProgram),
activityLogs: Object.assign(activityLogs, activityLogs),
serviceLayout: Object.assign(serviceLayout, serviceLayout),
settings: Object.assign(settings, settings),
wallet: Object.assign(wallet, wallet),
pricingRates: Object.assign(pricingRates, pricingRates),
}

export default pages