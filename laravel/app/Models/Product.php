<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $casts = [
        'price' => 'float',
        'compare_at_price' => 'float',
        'requires_shipping' => 'boolean',
        'available' => 'boolean',
        'published_at' => 'datetime',
        'grams' => 'integer',
        'is_deleted' => 'boolean',
    ];
    
    protected $fillable = [
        'external_id',
        'title',
        'handle',
        'description',
        'published_at',
        'vendor',
        'product_type',
        'sku',
        'requires_shipping',
        'available',
        'price',
        'grams',
        'compare_at_price',
        'tags'
    ];

    protected $hidden = [
        'created_at',
        'updated_at',
        'is_deleted',
    ];  
    

    public function productImage()
    {
        return $this->hasMany(ProductImage::class);
    }

    public function collectionProducts()
    {
        return $this->hasMany(CollectionProduct::class);
    }

     public function collections()
    {
        return $this->belongsToMany(Collection::class);
    }

}
