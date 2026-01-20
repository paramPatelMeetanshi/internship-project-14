<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
         $validated = $request->validate([
            'external_id'        => 'required|integer|unique:products,external_id',
            'title'              => 'required|string|max:255',
            'handle'             => 'required|string|max:255|unique:products,handle',
            'description'        => 'nullable|string',
            'vendor'             => 'nullable|string|max:255',
            'product_type'       => 'nullable|string|max:255',
            'sku'                => 'nullable|string|max:50',
            'requires_shipping'  => 'boolean',
            'available'          => 'boolean',
            'price'              => 'nullable|numeric',
            'compare_at_price'   => 'nullable|numeric',
            'grams'              => 'integer',
            'tags'               => 'nullable|string',
            'published_at'       => 'nullable|date',
        ]);

        $product = Product::create($validated);

         return response()->json([
            'status'  => true,
            'message' => 'Product created successfully',
            'data'    => $product
        ], 201);
    }

    /**
     * Display the specified resource  .
     */
    public function show(Product $product)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        //
    }
}
