@extends('layouts.master')

@section('title', 'Collections')

@section('content')
<div class="max-w-7xl mx-auto bg-white shadow rounded p-6">

    <h1 class="text-2xl font-bold mb-6">Collections</h1>

    <div class="flex justify-end mb-6">
        <a href="{{ route('collections.create') }}"
           class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Add Collection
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
                <th class="border p-2">Title</th>
                <th class="border p-2">Description</th>
                <th class="border p-2">Image</th>
                <th class="border p-2">Published At</th>
                <th class="border p-2">Products Count</th>
                <th class="border p-2">Actions</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($collections as $collection)
                <tr>
                    <td class="border p-2">{{ $collection['title'] }}</td>
                    <td class="border p-2">{{ $collection['description'] }}</td>
                    <td class="border p-2"><img src="{{ $collection['images'] }}" alt="" width="100" height="100"></td>
                    <td class="border p-2">{{ $collection['published_at'] }}</td>
                    <td class="border p-2">{{ $collection['products_count'] }}</td>
                    <td class="border p-2">
                        <a href="{{ route('collections.edit', $collection['id']) }}"
                           class="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700">
                            Edit
                        </a>
                        <form action="{{ route('collections.destroy', $collection['id']) }}" method="POST"
                              class="inline"
                              onclick="return confirm('Are you sure you want to delete this collection?');">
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