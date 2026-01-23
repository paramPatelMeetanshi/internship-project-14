<?php

namespace App\Http\Controllers;

use App\Models\Collection;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\File;
use App\Models\CollectionProduct;

class CollectionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $collections = Collection::where('is_deleted', false)->withCount('products')->get();

        return response()->json([
            'status'  => true,
            'message' => 'Collections retrieved successfully',
            'data'    => $collections
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'published_at' => 'nullable|date',
            'images' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            
        ]);

        $validated['external_id'] = now()->format('ymdHis') . rand(100, 999);
        $validated['handle'] = Str::slug($validated['title']);

        if ($request->has('image')) {

            $image = $request->file('image');
            $originalName = pathinfo($image->getClientOriginalName(), PATHINFO_FILENAME);
            $extension = $image->getClientOriginalExtension();
            $safeName = Str::slug($originalName);

            $filename = $safeName.'_'.uniqid().'.'.$extension;

            $image->move(public_path('uploads/collection_images'), $filename);
            
            $validated['images'] = url('uploads/collection_images/' . $filename);
        }
        
        $collection = Collection::create($validated);
        
        return response()->json([
            'status'  => true,
            'message' => 'Collection created successfully',
            'data'    => $collection
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Collection $collection)
    {
        $collection->loadCount('products');
        return response()->json([
            'status'  => true,
            'message' => 'Collection retrieved successfully',
            'data'    => $collection
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Collection $collection)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'published_at' => 'nullable|date',
            'images' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            
        ]);

        if ($request->filled('title')) {
            $validated['handle'] = Str::slug($request->title);
        }

        if ($request->hasFile('image')) {

            if ($collection->images) {
                // Delete old image
                $oldImagePath = public_path(
                    str_replace(url('/'), '', $collection->images)
                );

                if (File::exists($oldImagePath)) {
                    File::delete($oldImagePath);
                }
            }

            // Upload new image
            $image = $request->file('image');
            $originalName = pathinfo($image->getClientOriginalName(), PATHINFO_FILENAME);
            $extension = $image->getClientOriginalExtension();

            $safeName = Str::slug($originalName);

            $filename = $safeName.'_'.uniqid().'.'.$extension;

            $image->move(public_path('uploads/collection_images'), $filename);
            
            $validated['images'] = url('uploads/collection_images/' . $filename);
        }
        
        $collection->update($validated);
        
        return response()->json([
            'status'  => true,
            'message' => 'Collection updated successfully',
            'data'    => $collection
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Collection $collection)
    {
        $collection->is_deleted = true;
        $collection->save();

        return response()->json([
            'status'  => true,
            'message' => 'Collection deleted successfully',
            'data'    => $collection
        ], 200);
    }

    public function getProductsByCollection(Collection $collection)
    {
        $products = $collection->products()->get();

        return response()->json([
            'message' => 'Collection products fetched successfully',
            'data'    => $products,
        ], 200);
    }
}
