import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
 * @see app/Providers/Filament/MerchantPanelProvider.php:86
 * @route '//merchant.localhost/{tenant}/wholesale-rates'
 */
export const legacy = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: legacy.url(args, options),
    method: 'get',
})

legacy.definition = {
    methods: ["get","head"],
    url: '//merchant.localhost/{tenant}/wholesale-rates',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see app/Providers/Filament/MerchantPanelProvider.php:86
 * @route '//merchant.localhost/{tenant}/wholesale-rates'
 */
legacy.url = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions) => {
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

    return legacy.definition.url
            .replace('{tenant}', parsedArgs.tenant.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see app/Providers/Filament/MerchantPanelProvider.php:86
 * @route '//merchant.localhost/{tenant}/wholesale-rates'
 */
legacy.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: legacy.url(args, options),
    method: 'get',
})
/**
 * @see app/Providers/Filament/MerchantPanelProvider.php:86
 * @route '//merchant.localhost/{tenant}/wholesale-rates'
 */
legacy.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: legacy.url(args, options),
    method: 'head',
})

    /**
 * @see app/Providers/Filament/MerchantPanelProvider.php:86
 * @route '//merchant.localhost/{tenant}/wholesale-rates'
 */
    const legacyForm = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: legacy.url(args, options),
        method: 'get',
    })

            /**
 * @see app/Providers/Filament/MerchantPanelProvider.php:86
 * @route '//merchant.localhost/{tenant}/wholesale-rates'
 */
        legacyForm.get = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: legacy.url(args, options),
            method: 'get',
        })
            /**
 * @see app/Providers/Filament/MerchantPanelProvider.php:86
 * @route '//merchant.localhost/{tenant}/wholesale-rates'
 */
        legacyForm.head = (args: { tenant: string | number | { public_id: string | number } } | [tenant: string | number | { public_id: string | number } ] | string | number | { public_id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: legacy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    legacy.form = legacyForm
const wholesaleRates = {
    legacy: Object.assign(legacy, legacy),
}

export default wholesaleRates