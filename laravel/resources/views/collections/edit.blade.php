@extends('layouts.master')

@section('title', 'Edit Collection')

@section('content')
<div class="max-w-4xl mx-auto bg-white shadow rounded p-6">

    <h1 class="text-2xl font-bold mb-6">Edit Collection</h1>

    @if ($errors->any())
        <div class="bg-red-100 text-red-700 p-3 rounded mb-4">
            <ul class="list-disc pl-5">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form method="POST" action="{{ route('collections.update', $collection['id']) }}" enctype="multipart/form-data">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

            <!-- Title -->
            <div>
                <label class="block font-medium mb-1">Title</label>
                <input type="text" name="title" value="{{ $collection['title'] }}"
                       class="w-full border rounded px-3 py-2">
            </div>


            <!-- Published At -->
            <div>
                <label class="block font-medium mb-1">Published At</label>
                <input type="datetime-local" name="published_at" value="{{ $collection['published_at'] }}"
                       class="w-full border rounded px-3 py-2">
            </div>

            <!-- Description -->
            <div class="md:col-span-2">
                <label class="block font-medium mb-1">Description</label>
                <textarea name="description" rows="4" 
                          class="w-full border rounded px-3 py-2">{{ $collection['description'] }}</textarea>
            </div>

            <!-- Image -->
            <div class="md:col-span-2">
                <label class="block font-medium mb-1">Image</label>
                <input type="file" name="images"
                       class="w-full border rounded px-3 py-2">
            </div>

        </div>

        <!-- Buttons -->
        <div class="mt-6 flex gap-4">
            <button type="submit"
                    class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                Save Collection
            </button>

            <a href="{{ route('collections.index') }}"
               class="bg-gray-300 px-6 py-2 rounded">
                Cancel
            </a>
        </div>

    </form>

</div>
@endsection
