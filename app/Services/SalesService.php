<?php

namespace App\Services;

use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Item;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Exception;

class SalesService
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
     * Process a complete Sale transaction.
     *
     * @param array $data {
     *   workspace_id: string,
     *   user_id: string,
     *   customer_id?: string,
     *   warehouse_id: string,
     *   items: array<{item_id: string, quantity: float, unit_price: float, discount?: float}>,
     *   payment_method: string,
     *   amount_paid: float,
     *   notes?: string
     * }
     * @return Sale
     */
    public function processSale(array $data): Sale
    {
        return DB::transaction(function () use ($data) {
            $workspaceId = $data['workspace_id'];
            $userId = $data['user_id'];
            $warehouseId = $data['warehouse_id'];

            // 1. Create Sale Header
            $sale = Sale::create([
                'workspace_id' => $workspaceId,
                'invoice_number' => $this->generateInvoiceNumber($workspaceId),
                'status' => 'completed',
                'customer_id' => $data['customer_id'] ?? null,
                'user_id' => $userId,
                'subtotal' => 0,
                'tax' => 0,
                'total' => 0,
                'payment_method' => $data['payment_method'],
                'notes' => $data['notes'] ?? null,
            ]);

            $totalSubtotal = 0;
            $totalTax = 0;
            $totalDiscount = 0;
            $totalCostOfGoodsSold = 0;

            // 2. Process Line Items
            foreach ($data['items'] as $itemData) {
                $item = Item::where('workspace_id', $workspaceId)
                    ->findOrFail($itemData['item_id']);

                $qty = (float) $itemData['quantity'];
                $unitPrice = (float) $itemData['unit_price'];
                $discount = (float) ($itemData['discount'] ?? 0);

                $lineSubtotal = round(($qty * $unitPrice) - $discount, 2);

                // Calculate Tax (Simplified for now)
                $taxResult = $this->taxService->calculateTax(
                    $lineSubtotal,
                    (float) ($item->tax_rate ?? 0) / 100,
                    (bool) ($item->tax_inclusive ?? false)
                );

                SaleItem::create([
                    'sale_id' => $sale->id,
                    'item_id' => $item->id,
                    'quantity' => $qty,
                    'unit_price' => $unitPrice,
                    'total' => $taxResult['totalAmount'],
                ]);

                // 3. Update Inventory
                $this->inventoryService->updateStock([
                    'workspace_id' => $workspaceId,
                    'item_id' => $item->id,
                    'warehouse_id' => $warehouseId,
                    'quantity' => -$qty,
                    'type' => 'sale',
                    'voucher_type' => 'sale',
                    'voucher_id' => $sale->id,
                    'voucher_number' => $sale->invoice_number,
                    'user_id' => $userId,
                ]);

                $totalSubtotal += $taxResult['baseAmount'];
                $totalTax += $taxResult['taxAmount'];
                $totalDiscount += $discount;
                $totalCostOfGoodsSold += ($qty * (float) ($item->cost ?? 0));
            }

            // 4. Update Sale Totals
            $grandTotal = round($totalSubtotal + $totalTax, 2);
            $sale->update([
                'subtotal' => $totalSubtotal,
                'tax' => $totalTax,
                'total' => $grandTotal,
            ]);

            // 5. Financial Posting (GL)
            $this->accountingService->postSaleToGL($workspaceId, [
                'saleId' => $sale->id,
                'invoiceNumber' => $sale->invoice_number,
                'saleDate' => now()->format('Y-m-d'),
                'total' => $grandTotal,
                'tax' => $totalTax,
                'amountPaid' => $data['amount_paid'],
                'paymentMethod' => $data['payment_method'],
                'customerId' => $data['customer_id'] ?? null,
                'costOfGoodsSold' => $totalCostOfGoodsSold,
            ]);

            return $sale;
        });
    }

    /**
     * Generate a unique Invoice Number for the workspace.
     */
    private function generateInvoiceNumber(string $workspaceId): string
    {
        $count = Sale::where('workspace_id', $workspaceId)->count() + 1;
        return 'INV-' . str_pad((string) $count, 6, '0', STR_PAD_LEFT);
    }
}
