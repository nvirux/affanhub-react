import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../../wayfinder'
import mobileApp from './mobile-app'
/**
* @see \App\Http\Controllers\StorefrontController::brandPreview
 * @see app/Http/Controllers/StorefrontController.php:89
 * @route '/brand-preview.png'
 */
export const brandPreview = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: brandPreview.url(options),
    method: 'get',
})

brandPreview.definition = {
    methods: ["get","head"],
    url: '/brand-preview.png',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StorefrontController::brandPreview
 * @see app/Http/Controllers/StorefrontController.php:89
 * @route '/brand-preview.png'
 */
brandPreview.url = (options?: RouteQueryOptions) => {
    return brandPreview.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StorefrontController::brandPreview
 * @see app/Http/Controllers/StorefrontController.php:89
 * @route '/brand-preview.png'
 */
brandPreview.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: brandPreview.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StorefrontController::brandPreview
 * @see app/Http/Controllers/StorefrontController.php:89
 * @route '/brand-preview.png'
 */
brandPreview.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: brandPreview.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\StorefrontController::brandPreview
 * @see app/Http/Controllers/StorefrontController.php:89
 * @route '/brand-preview.png'
 */
    const brandPreviewForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: brandPreview.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\StorefrontController::brandPreview
 * @see app/Http/Controllers/StorefrontController.php:89
 * @route '/brand-preview.png'
 */
        brandPreviewForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: brandPreview.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\StorefrontController::brandPreview
 * @see app/Http/Controllers/StorefrontController.php:89
 * @route '/brand-preview.png'
 */
        brandPreviewForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: brandPreview.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    brandPreview.form = brandPreviewForm
/**
 * @see routes/tenant.php:126
 * @route '/admin/{any?}'
 */
export const admin = (args?: { any?: string | number } | [any: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: admin.url(args, options),
    method: 'get',
})

admin.definition = {
    methods: ["get","head"],
    url: '/admin/{any?}',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/tenant.php:126
 * @route '/admin/{any?}'
 */
admin.url = (args?: { any?: string | number } | [any: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { any: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    any: args[0],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "any",
        ])

    const parsedArgs = {
                        any: args?.any,
                }

    return admin.definition.url
            .replace('{any?}', parsedArgs.any?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see routes/tenant.php:126
 * @route '/admin/{any?}'
 */
admin.get = (args?: { any?: string | number } | [any: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: admin.url(args, options),
    method: 'get',
})
/**
 * @see routes/tenant.php:126
 * @route '/admin/{any?}'
 */
admin.head = (args?: { any?: string | number } | [any: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: admin.url(args, options),
    method: 'head',
})

    /**
 * @see routes/tenant.php:126
 * @route '/admin/{any?}'
 */
    const adminForm = (args?: { any?: string | number } | [any: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: admin.url(args, options),
        method: 'get',
    })

            /**
 * @see routes/tenant.php:126
 * @route '/admin/{any?}'
 */
        adminForm.get = (args?: { any?: string | number } | [any: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: admin.url(args, options),
            method: 'get',
        })
            /**
 * @see routes/tenant.php:126
 * @route '/admin/{any?}'
 */
        adminForm.head = (args?: { any?: string | number } | [any: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: admin.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    admin.form = adminForm
const store = {
    mobileApp: Object.assign(mobileApp, mobileApp),
brandPreview: Object.assign(brandPreview, brandPreview),
admin: Object.assign(admin, admin),
}

export default store