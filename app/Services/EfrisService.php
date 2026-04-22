<?php

namespace App\Services;

use App\Models\Workspace;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * EFRIS Integration Service
 * Electronic Fiscal Receipting and Invoicing System for Uganda Revenue Authority (WEAF API)
 */
class EfrisService
{
    protected ?string $baseUrl = null;
    protected ?string $apiToken = null;
    protected ?string $tin = null;

    public function __construct(?Workspace $workspace = null)
    {
        if ($workspace) {
            $this->setWorkspace($workspace);
        }
    }

    public function setWorkspace(Workspace $workspace): self
    {
        $this->tin = $workspace->efris_tin;
        $this->apiToken = $workspace->efris_token;

        // Use workspace-specific base URL if available, otherwise use environment-based
        if ($workspace->efris_base_url) {
            $this->baseUrl = $workspace->efris_base_url;
        } else {
            $this->baseUrl = ($workspace->efris_environment === 'production')
                ? 'https://api.weafefrisapi.space'
                : 'https://test-api.weafefrisapi.space';
        }

        return $this;
    }

    public function getBaseUrl(): string
    {
        return $this->baseUrl ?? ($this->isProduction() ? $this->productionBaseUrl : $this->testBaseUrl);
    }

    public function isProduction(): bool
    {
        return config('services.efris.environment') === 'production';
    }

    public function validateToken(): array
    {
        if (!$this->apiToken) {
            return [
                'success' => false,
                'error' => 'No API token configured',
            ];
        }

        try {
            $response = Http::post('https://weafcompany.com/api/v1/auth/validate-token', [
                'token' => $this->apiToken,
            ]);

            if ($response->successful()) {
                $data = $response->json();

                return [
                    'success' => ($data['status']['returnCode'] ?? '') === '00',
                    'valid' => $data['data']['token_valid'] ?? false,
                    'user' => $data['data']['user'] ?? null,
                ];
            }

            return [
                'success' => false,
                'error' => $this->parseError($response),
            ];
        } catch (\Exception $e) {
            return [
                'success' => false,
                'error' => $e->getMessage(),
            ];
        }
    }

    protected function parseError($response): string
    {
        $data = $response->json();

        if (isset($data['status']['returnMessage'])) {
            return $data['status']['returnMessage'];
        }

        if (isset($data['error'])) {
            return $data['error'];
        }

        if (isset($data['data']['message'])) {
            return $data['data']['message'];
        }

        return 'Unknown error occurred';
    }

    /**
     * Generate fiscal invoice via EFRIS API
     */
    public function generateInvoice(string $tin, string $token, array $invoiceData): array
    {
        return $this->request($tin, $token, '/api/{{tin}}/generate-fiscal-invoice', ['data' => $invoiceData]);
    }

    /**
     * Generate fiscal receipt via EFRIS API
     */
    public function generateReceipt(string $tin, string $token, array $receiptData): array
    {
        return $this->request($tin, $token, '/api/{{tin}}/generate-fiscal-receipt', ['data' => $receiptData]);
    }

    /**
     * Sync products from EFRIS
     */
    public function syncProducts(string $tin, string $token, array $params = []): array
    {
        return $this->request($tin, $token, '/api/{{tin}}/sync-products', $params);
    }

    /**
     * Register products with EFRIS
     */
    public function registerProducts(string $tin, string $token, array $products): array
    {
        return $this->request($tin, $token, '/api/{{tin}}/register-product', ['products' => $products]);
    }

    /**
     * Increase stock in EFRIS
     */
    public function increaseStock(string $tin, string $token, array $stockData): array
    {
        return $this->request($tin, $token, '/api/{{tin}}/increase-stock', $stockData);
    }

    /**
     * Decrease stock in EFRIS
     */
    public function decreaseStock(string $tin, string $token, array $stockData): array
    {
        return $this->request($tin, $token, '/api/{{tin}}/decrease-stock', $stockData);
    }

    /**
     * Apply for credit note
     */
    public function applyCreditNote(string $tin, string $token, array $creditNoteData): array
    {
        return $this->request($tin, $token, '/api/{{tin}}/apply-for-creditnote', ['generalInfo' => $creditNoteData]);
    }

    /**
     * Map a sale to EFRIS invoice format
     */
    public static function formatSaleAsInvoice($sale, $items, string $operator, string $currency = 'UGX'): array
    {
        $buyerDetails = [
            'buyerBusinessName' => $sale->customer?->name ?? 'Walk-in Customer',
            'buyerType' => '1', // Individual
        ];

        if ($sale->customer?->tin) {
            $buyerDetails['buyerTin'] = $sale->customer->tin;
            $buyerDetails['buyerType'] = '0'; // Business
        }

        $efrisItems = [];
        foreach ($items as $item) {
            $total = $item->quantity * $item->unit_price;
            $efrisItems[] = [
                'itemCode' => $item->item?->sku ?? 'ITEM-' . $item->item_id,
                'quantity' => (float) $item->quantity,
                'unitPrice' => (float) $item->unit_price,
                'total' => (float) $total,
                'taxForm' => '101',
                'taxRule' => 'STANDARD',
                'paymentMode' => '101',
                'invoiceIndustryCode' => '101',
                'netAmount' => (float) $total,
                'discountFlag' => 2,
                'deemedFlag' => 2,
                'discountTotal' => '0',
                'exciseFlag' => '2',
            ];
        }

        return [
            'sellerDetails' => [
                'placeOfBusiness' => $sale->workspace?->address ?? '',
                'referenceNo' => $sale->sale_number ?? $sale->invoice_number,
                'issuedDate' => $sale->created_at->format('d/m/Y H:i:s'),
            ],
            'basicInformation' => [
                'operator' => $operator,
                'currency' => $currency,
                'invoiceType' => 1,
                'invoiceKind' => 1,
                'paymentMode' => '101',
                'invoiceIndustryCode' => '101',
            ],
            'buyerDetails' => $buyerDetails,
            'itemsBought' => $efrisItems,
        ];
    }

    /**
     * Initialize EFRIS client for a workspace
     */
    public function getWorkspaceConfig(Workspace $workspace): ?array
    {
        if (!$workspace->efris_enabled || !$workspace->efris_tin || !$workspace->efris_token) {
            return null;
        }

        return [
            'tin' => $workspace->efris_tin,
            'token' => $workspace->efris_token,
            'base_url' => $this->getBaseUrl(),
        ];
    }

    /**
     * Send HTTP request to EFRIS API
     */
    protected function request(string $tin, string $token, string $endpoint, array $body = []): array
    {
        $url = str_replace('{{tin}}', $tin, $this->getBaseUrl() . $endpoint);

        try {
            $response = Http::withHeaders([
                'Content-Type' => 'application/json',
                'Accept' => 'application/json',
                'Authorization' => 'Bearer ' . $token,
            ])->post($url, $body);

            if (!$response->successful()) {
                $errorData = $response->json();
                $errorMessage = $errorData['status']['returnMessage'] ?? $response->reasonPhrase();

                Log::error('EFRIS API Error', [
                    'endpoint' => $endpoint,
                    'status' => $response->status(),
                    'tin' => $tin,
                    'error' => $errorMessage,
                ]);

                throw new \Exception($errorMessage);
            }

            return $response->json();
        } catch (Throwable $e) {
            Log::error('EFRIS Request Exception', [
                'endpoint' => $endpoint,
                'message' => $e->getMessage(),
            ]);

            throw $e;
        }
    }
}
