<?php

namespace App\Observers;

use App\Models\Item;
use App\Services\EfrisService;
use Illuminate\Support\Facades\Log;

class ItemObserver
{
    /**
     * Handle the Item "created" event.
     * Automatically register with EFRIS if the item is valid and EFRIS is enabled.
     */
    public function created(Item $item): void
    {
        // Only auto-register if EFRIS is enabled for the workspace
        $workspace = $item->workspace;
        if (!$workspace || !$workspace->efris_enabled || !$workspace->efris_tin) {
            return;
        }

        // Check if item already has EFRIS code
        if ($item->efris_item_code) {
            return;
        }

        // Register with EFRIS asynchronously using a job
        dispatch(static function () use ($item) {
            try {
                $workspace = $item->workspace;
                $efrisService = new EfrisService($workspace);
                
                $efrisProduct = $this->mapItemToEfrisProduct($item, $workspace->currency ?? 'UGX');
                $response = $efrisService->registerProducts($workspace->efris_tin, $workspace->efris_token, [$efrisProduct]);

                $goodsCode = $response['data']['goodsCode']
                    ?? $response['data']['goodsDetails'][0]['goodsCode']
                    ?? null;

                if ($goodsCode) {
                    $item->update([
                        'efris_item_code' => $goodsCode,
                        'efris_tax_form' => $efrisProduct['taxForm'],
                        'efris_tax_rule' => $efrisProduct['taxRule'],
                    ]);
                    Log::info('EFRIS: Item auto-registered successfully', ['itemId' => $item->id, 'goodsCode' => $goodsCode]);
                }
            } catch (\Exception $e) {
                Log::error('EFRIS: Failed to auto-register item', ['itemId' => $item->id, 'error' => $e->getMessage()]);
            }
        })->onQueue('efris');
    }

    /**
     * Handle the Item "updated" event.
     * Register with EFRIS if the item becomes valid and doesn't have an EFRIS code.
     */
    public function updated(Item $item): void
    {
        // Check if relevant fields changed (name, price, etc.)
        if ($item->isDirty(['name', 'price', 'sku'])) {
            // Only auto-register if EFRIS is enabled and no code exists
            if (!$item->efris_item_code && $item->workspace?->efris_enabled) {
                $this->created($item);
            }
        }
    }

    /**
     * Map item to EFRIS product format
     */
    private function mapItemToEfrisProduct(Item $item, string $currency = 'UGX'): array
    {
        return [
            'goodsName' => $item->name,
            'goodsCode' => $item->sku ?? 'ITEM-' . $item->id,
            'measureUnit' => 'PCS',
            'unitPrice' => (float) $item->price,
            'currency' => $currency,
            'taxForm' => '101',
            'taxRule' => 'STANDARD',
            'commodityCategory' => '101',
        ];
    }
}
