<?php

namespace App\Observers;

use App\Models\InventoryLocation;
use App\Services\EfrisService;
use Illuminate\Support\Facades\Log;

class StockObserver
{
    /**
     * Handle the InventoryLocation "updated" event.
     * Automatically sync with EFRIS if the workspace has EFRIS enabled.
     */
    public function updated(InventoryLocation $inventory): void
    {
        $workspace = $inventory->workspace;
        if (!$workspace || !$workspace->efris_enabled || !$workspace->efris_tin || !$workspace->efris_token) {
            return;
        }

        // Only sync for items that have EFRIS codes
        $item = $inventory->item;
        if (!$item || !$item->efris_item_code) {
            return;
        }

        // Determine if this is a stock increase or decrease
        $oldQuantity = (float) $inventory->getOriginal('quantity');
        $newQuantity = (float) $inventory->quantity;
        $quantityChange = $newQuantity - $oldQuantity;

        if ($quantityChange === 0) {
            return;
        }

        // Sync asynchronously using a job
        dispatch(function () use ($inventory, $workspace, $item, $quantityChange) {
            try {
                $efrisService = new EfrisService($workspace);
                
                $stockData = [
                    'items' => [[
                        'itemCode' => $item->efris_item_code,
                        'quantity' => abs($quantityChange),
                        'unitPrice' => (float) ($item->price ?? 0),
                    ]],
                    'reason' => $quantityChange > 0 ? 'Stock increase' : 'Stock decrease',
                ];

                if ($quantityChange > 0) {
                    $efrisService->increaseStock($workspace->efris_tin, $workspace->efris_token, $stockData);
                } else {
                    $efrisService->decreaseStock($workspace->efris_tin, $workspace->efris_token, $stockData);
                }

                Log::info('EFRIS: Stock synced successfully', ['inventoryId' => $inventory->id]);
            } catch (\Exception $e) {
                Log::error('EFRIS: Failed to sync stock', ['inventoryId' => $inventory->id, 'error' => $e->getMessage()]);
            }
        })->onQueue('efris');
    }
}
