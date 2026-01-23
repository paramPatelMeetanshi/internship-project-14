<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\File;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = Product::with('productImage')->where('is_deleted', false)->get();

        return response()->json([
            'status'  => true,
            'message' => 'Products retrieved successfully',
            'data'    => $products
        ], 200);
    }
    
    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
         $validated = $request->validate([
            'title'              => 'required|string|max:255',
            'description'        => 'nullable|string',
            'vendor'             => 'nullable|string|max:255',
            'product_type'       => 'nullable|string|max:255',
            'sku'                => 'nullable|string|max:50',
            'requires_shipping'  => 'nullable|boolean',
            'available'          => 'nullable|boolean',
            'price'              => 'nullable|numeric',
            'compare_at_price'   => 'nullable|numeric',
            'grams'              => 'nullable|integer',
            'tags'               => 'nullable|string',
            'published_at'       => 'nullable|date',

            'images'             => 'nullable|array',
            'images.*'           => 'image|mimes:jpeg,png,jpg,gif,webp|max:2048'
        ]);

        $validated['external_id'] = now()->format('ymdHis') . rand(100, 999);
        $validated['handle'] = Str::slug($validated['title']);

        $product = Product::create($validated);

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                
                $originalName = pathinfo($image->getClientOriginalName(), PATHINFO_FILENAME);
                $extension = $image->getClientOriginalExtension();
                $safeName = Str::slug($originalName);
                $filename = $safeName.'_'.uniqid().'.'.$extension;
                $image->move(public_path('uploads/product_images'), $filename);

                // Save path in DB
                $product->productImage()->create([
                    'image_url' => 'uploads/product_images/' . $filename
                ]);
            }
        }

        $product->load('productImage');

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
        $product->load('productImage');
        return response()->json([
            'status'  => true,
            'message' => 'Product retrieved successfully',
            'data'    => $product
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'title'              => 'required|string|max:255',
            'description'        => 'nullable|string',
            'vendor'             => 'nullable|string|max:255',
            'product_type'       => 'nullable|string|max:255',
            'sku'                => 'nullable|string|max:50',
            'requires_shipping'  => 'nullable|boolean',
            'available'          => 'nullable|boolean',
            'price'              => 'nullable|numeric',
            'compare_at_price'   => 'nullable|numeric',
            'grams'              => 'nullable|integer',
            'tags'               => 'nullable|string',
            'published_at'       => 'nullable|date',
            // NEW IMAGES
            'images'             => 'nullable|array',
            'images.*'           => 'image|mimes:jpeg,png,jpg,gif,webp|max:2048',

            // EXISTING IMAGES TO KEEP
            'existing_image_ids'   => 'nullable|array',
            'existing_image_ids.*' => 'integer|exists:product_images,id',
        ]);

        if ($request->filled('title')) {
            $validated['handle'] = Str::slug($request->title);
        }
        $validated['grams'] = $validated['grams'] ?? 0;

        $product->update($validated);

        /* IMAGE DELETE  */
        if ($request->has('existing_image_ids')) {
            $existingIds = $request->input('existing_image_ids', []);

            $imagesToDelete = $product->productImage()
                ->whereNotIn('id', $existingIds)
                ->get();

            foreach ($imagesToDelete as $img) {
                
                if ($img->image_url && File::exists(public_path($img->image_url))) {
                    File::delete(public_path($img->image_url));
                }
                $img->delete();
            }
        }
        /* New IMAGE ADD */
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                
                $originalName = pathinfo($image->getClientOriginalName(), PATHINFO_FILENAME);
                $extension = $image->getClientOriginalExtension();
                $safeName = Str::slug($originalName);
                $filename = $safeName.'_'.uniqid().'.'.$extension;
                $image->move(public_path('uploads/product_images'), $filename);

                // Save path in DB
                $product->productImage()->create([
                    'image_url' => 'uploads/product_images/' . $filename
                ]);
            }
        }

        $product->load('productImage');

        return response()->json([
            'status'  => true,
            'message' => 'Product updated successfully',
            'data'    => $product
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        foreach ($product->productImage as $image) {
            $filePath = public_path(parse_url($image->image_url, PHP_URL_PATH));
            if (file_exists($filePath)) {
                @unlink($filePath); 
            }
            $image->delete();
        }

        $product->is_deleted = true;
        $product->save();

        return response()->json([
            'status'  => true,
            'message' => 'Product deleted successfully',
            'data'    => $product
        ], 200);
    }

    public function getCollectionsByProduct(Product $product)
    {
        $collections = $product->collections()->get();

        return response()->json([
            'message' => 'Product collections fetched successfully',
            'data'    => $collections,
        ], 200);
    }
}
