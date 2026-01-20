<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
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

}
