<?php

namespace App\Models;

class RestaurantOrderItem extends BaseModel
{
    protected $fillable = [
        'workspace_id', 'restaurant_order_id', 'item_id',
        'item_name', 'quantity', 'unit_price', 'total', 'notes',
    ];

    protected $casts = [
        'quantity' => 'float',
        'unit_price' => 'float',
        'total' => 'float',
    ];

    public function restaurantOrder()
    {
        return $this->belongsTo(RestaurantOrder::class, 'restaurant_order_id');
    }
}
