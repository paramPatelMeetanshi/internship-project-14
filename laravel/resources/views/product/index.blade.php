@extends('layouts.master')

@section('title', 'Products')

@section('content')
<div class="max-w-7xl mx-auto bg-white shadow rounded p-6">

    <h1 class="text-2xl font-bold mb-6">Products</h1>

    <div class="flex justify-end mb-6">
        <a href="{{ route('products.create') }}"
           class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Add Product
        </a>
    </div>

    @if (session()->has('success'))
        <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6" role="alert">
            <strong class="font-bold">Success!</strong>
            <span class="block sm:inline">{{ session('success') }}</span>
        </div>
    @endif

    <table class="w-full border-collapse">
        <thead>
            <tr>
                <th class="border p-2">ID</th>
                <th class="border p-2">Title</th>
                <th class="border p-2">Vendor</th>
                <th class="border p-2">Product Type</th>
                <th class="border p-2">SKU</th>
                <th class="border p-2">Price</th>
                <th class="border p-2">Compare At Price</th>
                <th class="border p-2">Grams</th>
                <th class="border p-2">Published At</th>
                <th class="border p-2">Requires Shipping</th>
                <th class="border p-2">Available</th>
                <th class="border p-2">Actions</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($products as $product)
                <tr>
                    <td class="border p-2">{{ $product->id }}</td>
                    <td class="border p-2">{{ $product->title }}</td>
                    <td class="border p-2">{{ $product->vendor }}</td>
                    <td class="border p-2">{{ $product->product_type }}</td>
                    <td class="border p-2">{{ $product->sku }}</td>
                    <td class="border p-2">₹{{ $product->price }}</td>
                    <td class="border p-2">₹{{ $product->compare_at_price }}</td>
                    <td class="border p-2">{{ $product->grams }}</td>
                    <td class="border p-2">{{ $product->published_at }}</td>
                    <td class="border p-2">{{ $product->requires_shipping ? "Yes" : "No" }}</td>
                    <td class="border p-2">{{ $product->available ? "Yes" : "No" }}</td>
                    <td class="border p-2">
                        <a href="{{ route('products.edit', $product->id) }}"
                           class="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700">
                            Edit
                        </a>
                        <form action="{{ route('products.destroy', $product->id) }}" method="POST"
                              class="inline"
                              onclick="return confirm('Are you sure you want to delete this product?');">
                            @csrf
                            @method('DELETE')
                            <button type="submit"
                                    class="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 mt-2">
                                Delete
                            </button>
                        </form>
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>

</div>
@endsection