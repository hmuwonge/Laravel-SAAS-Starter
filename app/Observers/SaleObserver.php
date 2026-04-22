<?php

namespace App\Observers;

use App\Models\Sale;
use App\Services\EfrisService;
use Illuminate\Support\Facades\Log;

class SaleObserver
{
    /**
     * Handle the Sale "created" event.
     * Automatically submit to EFRIS if the sale is completed and EFRIS is enabled for the workspace.
     */
    public function created(Sale $sale): void
    {
        // Only auto-submit if sale is completed and not already submitted
        if ($sale->status !== 'completed') {
            return;
        }

        if ($sale->efris_status === 'success') {
            return;
        }

        $workspace = $sale->workspace;
        if (!$workspace || !$workspace->efris_enabled || !$workspace->efris_tin || !$workspace->efris_token) {
            return;
        }

        // Submit to EFRIS asynchronously using a job
        dispatch(function () use ($sale) {
            try {
                $workspace = $sale->workspace;
                $efrisService = new EfrisService($workspace);
                
                $sale->load('saleItems.item');
                $items = $sale->saleItems;
                $invoiceData = EfrisService::formatSaleAsInvoice($sale, $items, $sale->user->name, $workspace->currency ?? 'UGX');
                
                $response = $efrisService->generateInvoice($workspace->efris_tin, $workspace->efris_token, $invoiceData);
                
                if ($response['status']['returnCode'] ?? '' === '00') {
                    $sale->update([
                        'efris_status' => 'success',
                        'efris_invoice_number' => $response['data']['invoiceNo'] ?? null,
                        'efris_response' => json_encode($response),
                    ]);
                    Log::info('EFRIS: Sale auto-submitted successfully', ['saleId' => $sale->id]);
                } else {
                    $sale->update([
                        'efris_status' => 'failed',
                        'efris_response' => json_encode($response),
                    ]);
                    Log::error('EFRIS: Sale submission failed', ['saleId' => $sale->id, 'response' => $response]);
                }
            } catch (\Exception $e) {
                Log::error('EFRIS: Failed to auto-submit sale', ['saleId' => $sale->id, 'error' => $e->getMessage()]);
            }
        })->onQueue('efris');
    }

    /**
     * Handle the Sale "updated" event.
     * Submit to EFRIS when sale status changes to completed.
     */
    public function updated(Sale $sale): void
    {
        // Check if status changed to completed
        if ($sale->isDirty('status') && $sale->status === 'completed') {
            $this->created($sale);
        }
    }
}
