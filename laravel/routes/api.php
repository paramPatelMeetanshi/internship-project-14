<?php
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CollectionController;
use App\Http\Controllers\CollectionProductController;

Route::name('api.')->group(function () {

    Route::apiResource('products', ProductController::class);
    Route::apiResource('collections', CollectionController::class);

    //Product-collection
    Route::prefix('collection-products')->group(function () {

        Route::post('/', [CollectionProductController::class, 'store']);
        Route::delete('/', [CollectionProductController::class, 'destroy']);
    });

    Route::get('/collections/{collection}/products', [CollectionController::class, 'getProductsByCollection']);
    Route::get('/products/{product}/collections',[ProductController::class, 'getCollectionsByProduct']);

});
