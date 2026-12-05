import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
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
const StorefrontController = { brandPreview }

export default StorefrontController