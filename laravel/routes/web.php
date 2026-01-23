<?php

use App\Http\Controllers\Web\ProductController;
use App\Http\Controllers\Web\CollectionController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::resource('products', ProductController::class);
Route::resource('collections', CollectionController::class);