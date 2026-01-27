<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class CollectionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $apiUrl = 'http://127.0.0.1:8000/api/collections';

        $response = Http::get($apiUrl);
       
        if ($response->failed()) {
            return back()->withErrors('API failed to fetch collections');
        }

        $collections = $response->json('data');
        
        return view('collections.index', compact('collections'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('collections.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $apiUrl = 'http://127.0.0.1:8000/api/collections';
        $httpRequest = Http::asMultipart();

        if ($request->hasFile('images')) {
            $file = $request->file('images');
            $httpRequest->attach('images', fopen($file->getRealPath(), 'r'), $file->getClientOriginalName());
        }
        $result = $httpRequest->post($apiUrl, [
            'title'        => $request->title,
            'description'  => $request->description,
            'published_at' => $request->published_at,
        ]);

        if ($result->successful()) {
            return redirect()->route('collections.index')->with('success', 'Collection created successfully!');
        }

        return back()->withErrors(['api_error' => 'Failed to communicate with API']);        
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
       $apiUrl = 'http://127.0.0.1:8000/api/collections/' . $id;

        $response = Http::get($apiUrl);
       
        if ($response->failed()) {
            return back()->withErrors('API failed to fetch collections');
        }

        $collection = $response->json('data');
        
        return view('collections.edit', compact('collection'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $apiUrl = 'http://127.0.0.1:8000/api/collections/' . $id;
        
        $httpRequest = Http::asMultipart();
        $httpRequest->attach('_method', 'PUT');

        if ($request->hasFile('images')) {
            $file = $request->file('images');
            $httpRequest->attach('images', fopen($file->getRealPath(), 'r'), $file->getClientOriginalName());
        }

        $result = $httpRequest->post($apiUrl, [
            'title'        => $request->title,
            'description'  => $request->description,
            'published_at' => $request->published_at,
        ]);

        if ($result->successful()) {
            return redirect()->route('collections.index')->with('success', 'Collection updated successfully!');
        }

        return back()->withErrors(['api_error' => 'Failed to communicate with API']);        
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $apiUrl = 'http://127.0.0.1:8000/api/collections/' . $id;
        
        $result = Http::delete($apiUrl);

        if ($result->successful()) {
            return redirect()->route('collections.index')->with('success', 'Collection deleted successfully!');
        }

        return back()->withErrors(['api_error' => 'Failed to communicate with API']);        
    }
}
