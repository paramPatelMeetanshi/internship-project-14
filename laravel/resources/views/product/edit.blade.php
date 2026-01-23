@extends('layouts.master')

@section('title', 'Edit Product')

@section('content')
<div class="max-w-4xl mx-auto bg-white shadow rounded p-6">

    <h1 class="text-2xl font-bold mb-6">Edit Product</h1>

    @if ($errors->any())
        <div class="bg-red-100 text-red-700 p-3 rounded mb-4">
            <ul class="list-disc pl-5">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif


    <form method="POST" action="{{ route('products.update', $product->id) }}" enctype="multipart/form-data">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

            <!-- Title -->
            <div>
                <label class="block font-medium mb-1">Title</label>
                <input type="text" name="title" value="{{ $product->title }}" placeholder="Enter product title"
                       class="w-full border rounded px-3 py-2">
            </div>

            <!-- Vendor -->
            <div>
                <label class="block font-medium mb-1">Vendor</label>
                <input type="text" name="vendor" value="{{ $product->vendor }}" placeholder="Enter vendor name"
                       class="w-full border rounded px-3 py-2">
            </div>

            <!-- Product Type -->
            <div>
                <label class="block font-medium mb-1">Product Type</label>
                <input type="text" name="product_type" value="{{ $product->product_type }}" placeholder="Enter product type"
                       class="w-full border rounded px-3 py-2">
            </div>

            <!-- SKU -->
            <div>
                <label class="block font-medium mb-1">SKU</label>
                <input type="text" name="sku" value="{{ $product->sku }}" placeholder="Enter SKU"
                       class="w-full border rounded px-3 py-2">
            </div>

            <!-- Price -->
            <div>
                <label class="block font-medium mb-1">Price</label>
                <input type="number" step="0.01" name="price" value="{{ $product->price }}" placeholder="0.00"
                       class="w-full border rounded px-3 py-2">
            </div>

            <!-- Compare At Price -->
            <div>
                <label class="block font-medium mb-1">Compare At Price</label>
                <input type="number" step="0.01" name="compare_at_price" value="{{ $product->compare_at_price }}" placeholder="0.00"
                       class="w-full border rounded px-3 py-2">
            </div>

            <!-- Grams -->
            <div>
                <label class="block font-medium mb-1">Grams</label>
                <input type="number" name="grams" value="{{ $product->grams }}" placeholder="0"
                       class="w-full border rounded px-3 py-2">
            </div>

            <!-- Published At -->
            <div>
                <label class="block font-medium mb-1">Published At</label>
                <input type="datetime-local" name="published_at" value="{{ $product->published_at }}" placeholder="Select date and time"
                       class="w-full border rounded px-3 py-2">
            </div>

            <!-- Requires Shipping -->
            <div class="flex items-center gap-2 mt-6">
                <input type="checkbox" name="requires_shipping" value="1" {{ $product->requires_shipping ? 'checked' : '' }}>
                <label class="font-medium">Requires Shipping</label>
            </div>

            <!-- Available -->
            <div class="flex items-center gap-2 mt-6">
                <input type="checkbox" name="available" value="1" {{ $product->available ? 'checked' : '' }}>
                <label class="font-medium">Available</label>
            </div>

        </div>

        <!-- Description -->
        <div class="mt-4">
            <label class="block font-medium mb-1">Description</label>
            <textarea name="description" rows="3" placeholder="Enter product description" 
                      class="w-full border rounded px-3 py-2">{{ $product->description }}</textarea>
        </div>
        <!-- Image Upload -->
        <div class="mt-4">
            <label class="block font-medium mb-1">Images</label>
            <input type="file" name="images[]" multiple
                   class="w-full border rounded px-3 py-2"
                   accept="image/*">
        </div>
        <div class="mt-4">
            <label class="block font-medium mb-1">Current Images</label>

            @foreach ($product->productImage as $image)
                <div class="inline-block mr-3 mb-3 text-center">
                    <img src="{{ asset($image->image_url) }}"
                         class="w-24 h-24 object-cover rounded mb-1">

                    <label class="text-sm">
                        <input type="checkbox"
                               name="existing_image_ids[]"
                               value="{{ $image->id }}"
                               checked>
                        Keep
                    </label>
                </div>
            @endforeach
        </div>


        <!-- Tags -->
        <div class="mt-4">
            <label class="block font-medium mb-1">Tags</label>
            <input type="text" name="tags" value="{{ $product->tags }}" 
                   class="w-full border rounded px-3 py-2"
                   placeholder="comma,separated,tags">
        </div>

        <!-- Buttons -->
        <div class="mt-6 flex gap-4">
            <button type="submit"
                    class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                Update Product
            </button>

            <a href="{{ route('products.index') }}"
               class="bg-gray-300 px-6 py-2 rounded">
                Cancel
            </a>
        </div>

    </form>

</div>
@endsection
