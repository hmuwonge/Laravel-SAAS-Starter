<?php

namespace App\Services;

class TaxService
{
    /**
     * Calculate tax for a given amount
     *
     * @param float $amount
     * @param float $taxRate Decimal rate (e.g., 0.15 for 15%)
     * @param bool $taxInclusive
     * @param bool $taxExempt
     * @param int $precision
     * @return array
     */
    public function calculateTax(
        float $amount,
        float $taxRate,
        bool $taxInclusive,
        bool $taxExempt = false,
        int $precision = 2
    ): array {
        if ($taxExempt || $taxRate <= 0) {
            return [
                'baseAmount' => $amount,
                'taxAmount' => 0.0,
                'totalAmount' => $amount,
                'taxRate' => $taxRate,
                'taxInclusive' => $taxInclusive,
                'taxExempt' => $taxExempt
            ];
        }

        if ($taxInclusive) {
            // base = amount / (1 + taxRate)
            $baseAmount = $amount / (1 + $taxRate);
            $taxAmount = $amount - $baseAmount;
            $totalAmount = $amount;
        } else {
            // tax = amount * taxRate
            $baseAmount = $amount;
            $taxAmount = $amount * $taxRate;
            $totalAmount = $amount + $taxAmount;
        }

        $taxAmount = round($taxAmount, $precision);
        if ($taxInclusive) {
            $baseAmount = round($amount - $taxAmount, $precision);
        } else {
            $totalAmount = round($baseAmount + $taxAmount, $precision);
        }

        return [
            'baseAmount' => round($baseAmount, $precision),
            'taxAmount' => $taxAmount,
            'totalAmount' => round($totalAmount, $precision),
            'taxRate' => $taxRate,
            'taxInclusive' => $taxInclusive,
            'taxExempt' => $taxExempt
        ];
    }

    public function calculateFromPercent(
        float $amount,
        float $taxRatePercent,
        bool $taxInclusive,
        bool $taxExempt = false
    ): array {
        return $this->calculateTax($amount, $taxRatePercent / 100, $taxInclusive, $taxExempt);
    }
}
