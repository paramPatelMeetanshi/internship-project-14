<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\CollectionProduct;

class CollectionProductController extends Controller
{

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request){

        $validated = $request->validate([
            'product_id'       => 'required|exists:products,id',
            'collection_ids'   => 'required|array',
            'collection_ids.*' => 'exists:collections,id',
        ]);

        foreach ($validated['collection_ids'] as $collectionId) {

            CollectionProduct::firstOrCreate([
                'product_id'    => $validated['product_id'],
                'collection_id' => $collectionId,
            ]);
        }

        return response()->json([
            'status'  => true,
            'message' => 'Collection product created successfully',
        ], 201);
    }


    /**
     * Remove the specified resource from storage.
     */

    public function destroy(Request $request)
    {
        $validated = $request->validate([
            'product_id'        => 'required|exists:products,id',
            'collection_ids'    => 'required|array|min:1',
            'collection_ids.*'  => 'exists:collections,id',
        ]);

        $deletedRecords = CollectionProduct::where('product_id', $validated['product_id'])
            ->whereIn('collection_id', $validated['collection_ids'])
            ->get();

        if ($deletedRecords->isEmpty()) {
            return response()->json([
                'message' => 'No matching product-collection relations found',
                'data'    => [],
            ], 404);
        }

        CollectionProduct::where('product_id', $validated['product_id'])
            ->whereIn('collection_id', $validated['collection_ids'])
            ->delete();

        return response()->json([
            'message' => 'Collections removed from product successfully',
            'data'    => $deletedRecords,
        ], 200);
    }

}
