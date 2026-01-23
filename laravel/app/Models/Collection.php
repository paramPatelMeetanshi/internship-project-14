<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Collection extends Model
{
    protected $fillable = [
        'external_id',
        'title',
        'handle',
        'description',
        'published_at',
        'images',
        'products_count',
    ];

    protected $hidden = [
        'created_at',
        'updated_at',
        'is_deleted',
    ];

    public function collectionProducts()
    {
        return $this->hasMany(CollectionProduct::class);
    }

    public function products()
    {
        return $this->belongsToMany(Product::class, 'collection_product');
    }
}
