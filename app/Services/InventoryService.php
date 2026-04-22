<?php

namespace App\Services;

use App\Models\Item;
use App\Models\InventoryLocation;
use App\Models\Warehouse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Exception;

class InventoryService
{
    protected AccountingService $accountingService;

    public function __construct(AccountingService $accountingService)
    {
        $this->accountingService = $accountingService;
    }

    /**
     * Update stock level.
     *
     * @param array $data {
     *   workspace_id: string,
     *   item_id: string,
     *   warehouse_id: string,
     *   quantity: float,
     *   type: string,
     *   voucher_type: string,
     *   voucher_id: string,
     *   voucher_number?: string,
     *   remarks?: string,
     *   user_id?: string,
     *   auto_post_gl?: boolean
     * }
     */
    public function updateStock(array $data): InventoryLocation
    {
        return DB::transaction(function () use ($data) {
            $workspaceId = $data['workspace_id'];
            $itemId = $data['item_id'];
            $warehouseId = $data['warehouse_id'];
            $qtyChange = (float) $data['quantity'];

            // 1. Get or Create InventoryLocation
            $inventory = InventoryLocation::firstOrCreate(
                [
                    'workspace_id' => $workspaceId,
                    'item_id' => $itemId,
                    'warehouse_id' => $warehouseId,
                ],
                ['quantity' => 0]
            );

            // 2. Calculate New Balance
            $oldBalance = (float) $inventory->quantity;
            $newBalance = round($oldBalance + $qtyChange, 3);

            // 3. Update InventoryLocation
            $inventory->update(['quantity' => $newBalance]);

            // 4. Update Item Total Stock
            $item = Item::where('workspace_id', $workspaceId)
                ->findOrFail($itemId);
            $item->increment('stock_quantity', $qtyChange);

            // 5. Auto-Post to General Ledger for Adjustments
            if ($data['type'] === 'adjustment' && ($data['auto_post_gl'] ?? true)) {
                $this->accountingService->postStockAdjustmentToGL($workspaceId, [
                    'adjustmentId' => $inventory->id,
                    'itemName' => $item->name,
                    'quantityChange' => $qtyChange,
                    'costPrice' => (float)($item->cost ?? 0),
                    'remarks' => $data['remarks'] ?? 'Manual adjustment'
                ]);
            }

            return $inventory;
        });
    }

    /**
     * Transfer stock between warehouses.
     */
    public function transferStock(array $data): void
    {
        DB::transaction(function () use ($data) {
            $workspaceId = $data['workspace_id'];
            $itemId = $data['item_id'];
            $fromWarehouseId = $data['from_warehouse_id'];
            $toWarehouseId = $data['to_warehouse_id'];
            $qty = (float) $data['quantity'];

            if ($qty <= 0) throw new Exception('Quantity must be greater than zero');

            // 1. Reduce from Source
            $this->updateStock([
                'workspace_id' => $workspaceId,
                'item_id' => $itemId,
                'warehouse_id' => $fromWarehouseId,
                'quantity' => -$qty,
                'type' => 'transfer',
                'voucher_type' => 'stock_transfer',
                'voucher_id' => $data['transfer_id'],
                'remarks' => "Transfer to: " . $toWarehouseId,
                'auto_post_gl' => false
            ]);

            // 2. Add to Destination
            $this->updateStock([
                'workspace_id' => $workspaceId,
                'item_id' => $itemId,
                'warehouse_id' => $toWarehouseId,
                'quantity' => $qty,
                'type' => 'transfer',
                'voucher_type' => 'stock_transfer',
                'voucher_id' => $data['transfer_id'],
                'remarks' => "Transfer from: " . $fromWarehouseId,
                'auto_post_gl' => false
            ]);

            // 3. Audit trail in GL
            $item = Item::find($itemId);
            $this->accountingService->postStockTransferToGL($workspaceId, [
                'transferId' => $data['transfer_id'],
                'transferNo' => $data['transfer_number'] ?? null,
                'items' => [[
                    'itemName' => $item->name ?? 'Unknown Item',
                    'quantity' => $qty,
                    'costPrice' => (float)($item->cost ?? 0)
                ]]
            ]);
        });
    }

    /**
     * Get stock level for an item in a warehouse.
     */
    public function getStockLevel(string $workspaceId, string $itemId, string $warehouseId): float
    {
        $inventory = InventoryLocation::where([
            'workspace_id' => $workspaceId,
            'item_id' => $itemId,
            'warehouse_id' => $warehouseId,
        ])->first();

        return $inventory ? (float) $inventory->quantity : 0;
    }

    /**
     * Get total stock across all warehouses for an item.
     */
    public function getTotalStock(string $workspaceId, string $itemId): float
    {
        $item = Item::where('workspace_id', $workspaceId)
            ->findOrFail($itemId);

        return (float) $item->stock_quantity;
    }
}
