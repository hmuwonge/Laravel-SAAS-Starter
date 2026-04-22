<?php

namespace App\Services;

use App\Models\Purchase;
use App\Models\PurchaseItem;
use App\Models\Item;
use Illuminate\Support\Facades\DB;
use Exception;

class PurchaseService
{
    protected InventoryService $inventoryService;
    protected AccountingService $accountingService;
    protected TaxService $taxService;

    public function __construct(
        InventoryService $inventoryService,
        AccountingService $accountingService,
        TaxService $taxService
    ) {
        $this->inventoryService = $inventoryService;
        $this->accountingService = $accountingService;
        $this->taxService = $taxService;
    }

    /**
     * Process a complete Purchase transaction.
     *
     * @param array $data {
     *   workspace_id: string,
     *   user_id: string,
     *   supplier_id: string,
     *   warehouse_id: string,
     *   items: array<{item_id: string, quantity: float, cost_price: float, discount?: float}>,
     *   payment_method: string,
     *   amount_paid: float,
     *   purchase_date: string (YYYY-MM-DD),
     *   notes?: string
     * }
     * @return Purchase
     */
    public function processPurchase(array $data): Purchase
    {
        return DB::transaction(function () use ($data) {
            $workspaceId = $data['workspace_id'];
            $userId = $data['user_id'];
            $warehouseId = $data['warehouse_id'];

            // 1. Create Purchase Header
            $purchase = Purchase::create([
                'workspace_id' => $workspaceId,
                'purchase_order_number' => $this->generatePurchaseNumber($workspaceId),
                'supplier_id' => $data['supplier_id'],
                'user_id' => $userId,
                'subtotal' => 0,
                'tax' => 0,
                'total' => 0,
                'status' => 'completed',
                'notes' => $data['notes'] ?? null,
                'purchase_date' => $data['purchase_date'] ?? now()->format('Y-m-d'),
            ]);

            $totalSubtotal = 0;
            $totalTax = 0;
            $totalDiscount = 0;

            // 2. Process Line Items
            foreach ($data['items'] as $itemData) {
                $item = Item::findOrFail($itemData['item_id']);

                $qty = (float) $itemData['quantity'];
                $costPrice = (float) $itemData['cost_price'];
                $discount = (float) ($itemData['discount'] ?? 0);

                $lineSubtotal = round(($qty * $costPrice) - $discount, 2);

                // Calculate Tax
                $taxResult = $this->taxService->calculateTax(
                    $lineSubtotal,
                    (float) ($item->tax_rate ?? 0) / 100,
                    (bool) ($item->tax_inclusive ?? false)
                );

                PurchaseItem::create([
                    'workspace_id' => $workspaceId,
                    'purchase_id' => $purchase->id,
                    'item_id' => $item->id,
                    'quantity' => $qty,
                    'unit_cost' => $costPrice,
                    'discount' => $discount,
                    'tax_amount' => $taxResult['taxAmount'],
                    'tax_rate' => $taxResult['taxRate'] * 100,
                    'total' => $taxResult['totalAmount'],
                ]);

                // 3. Update Inventory (Stock IN)
                $this->inventoryService->updateStock([
                    'workspace_id' => $workspaceId,
                    'item_id' => $item->id,
                    'warehouse_id' => $warehouseId,
                    'quantity' => $qty,
                    'type' => 'purchase',
                    'voucher_type' => 'purchase',
                    'voucher_id' => $purchase->id,
                    'voucher_number' => $purchase->purchase_order_number,
                    'user_id' => $userId,
                ]);

                // 4. Update Item Cost Price (Moving Average or Latest Cost)
                $item->update(['cost' => $costPrice]);

                $totalSubtotal += $taxResult['baseAmount'];
                $totalTax += $taxResult['taxAmount'];
                $totalDiscount += $discount;
            }

            // 5. Update Purchase Totals
            $grandTotal = round($totalSubtotal + $totalTax, 2);
            $purchase->update([
                'subtotal' => $totalSubtotal,
                'tax' => $totalTax,
                'total' => $grandTotal,
            ]);

            // 6. Financial Posting (GL)
            $this->accountingService->postPurchaseToGL($workspaceId, [
                'purchaseId' => $purchase->id,
                'invoiceNumber' => $purchase->purchase_order_number,
                'purchaseDate' => $purchase->purchase_date->format('Y-m-d'),
                'total' => $grandTotal,
                'tax' => $totalTax,
                'amountPaid' => $data['amount_paid'],
                'paymentMethod' => $data['payment_method'],
                'supplierId' => $data['supplier_id'],
            ]);

            return $purchase;
        });
    }

    private function generatePurchaseNumber(string $workspaceId): string
    {
        $count = Purchase::where('workspace_id', $workspaceId)->count() + 1;
        return 'PUR-' . str_pad((string) $count, 6, '0', STR_PAD_LEFT);
    }
}
