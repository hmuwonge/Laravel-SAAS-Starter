<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Stock Movements
        if (!Schema::hasTable('stock_movements')) {
            Schema::create('stock_movements', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('item_id');
                $table->uuid('warehouse_id')->nullable();
                $table->decimal('quantity', 10, 2);
                $table->string('type'); // purchase, sale, adjustment, transfer, etc.
                $table->string('voucher_type')->nullable();
                $table->string('voucher_id')->nullable();
                $table->string('voucher_number')->nullable();
                $table->text('remarks')->nullable();
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->index('item_id');
                $table->index('warehouse_id');
            });
        }

        // Purchase Payments
        if (!Schema::hasTable('purchase_payments')) {
            Schema::create('purchase_payments', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('purchase_id');
                $table->decimal('amount', 10, 2);
                $table->string('payment_method');
                $table->date('payment_date');
                $table->text('notes')->nullable();
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->index('purchase_id');
            });
        }

        // Customer Addresses
        if (!Schema::hasTable('customer_addresses')) {
            Schema::create('customer_addresses', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('customer_id');
                $table->string('address_line1');
                $table->string('address_line2')->nullable();
                $table->string('city')->nullable();
                $table->string('state')->nullable();
                $table->string('postal_code')->nullable();
                $table->string('country')->nullable();
                $table->boolean('is_default')->default(false);
                $table->timestamps();
                
                $table->index('customer_id');
            });
        }

        // Customer Contacts
        if (!Schema::hasTable('customer_contacts')) {
            Schema::create('customer_contacts', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('customer_id');
                $table->string('contact_type'); // phone, email, etc.
                $table->string('contact_value');
                $table->string('label')->nullable();
                $table->boolean('is_primary')->default(false);
                $table->timestamps();
                
                $table->index('customer_id');
            });
        }

        // EFRIS Configurations
        if (!Schema::hasTable('efris_configurations')) {
            Schema::create('efris_configurations', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->string('tin');
                $table->string('token')->nullable();
                $table->boolean('enabled')->default(false);
                $table->timestamps();
                
                $table->index('workspace_id');
            });
        }

        // Accounting Groups
        if (!Schema::hasTable('account_groups')) {
            Schema::create('account_groups', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->string('name');
                $table->string('code');
                $table->string('type');
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                
                $table->index('workspace_id');
            });
        }

        // Chart of Accounts
        if (!Schema::hasTable('chart_of_accounts')) {
            Schema::create('chart_of_accounts', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('parent_id')->nullable();
                $table->string('name');
                $table->string('code');
                $table->string('root_type');
                $table->string('type');
                $table->boolean('is_active')->default(true);
                $table->boolean('is_system')->default(false);
                $table->decimal('opening_balance', 15, 2)->default(0);
                $table->decimal('balance', 15, 2)->default(0);
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->index('parent_id');
            });
        }

        // Accounting Settings
        if (!Schema::hasTable('accounting_settings')) {
            Schema::create('accounting_settings', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('default_receivable_account_id')->nullable();
                $table->uuid('default_payable_account_id')->nullable();
                $table->uuid('default_income_account_id')->nullable();
                $table->uuid('default_cash_account_id')->nullable();
                $table->uuid('default_bank_account_id')->nullable();
                $table->uuid('default_tax_account_id')->nullable();
                $table->uuid('default_cogs_account_id')->nullable();
                $table->uuid('default_stock_account_id')->nullable();
                $table->uuid('default_round_off_account_id')->nullable();
                $table->uuid('default_advance_received_account_id')->nullable();
                $table->uuid('default_cost_center_id')->nullable();
                $table->uuid('default_stock_adjustment_account_id')->nullable();
                $table->uuid('default_wip_account_id')->nullable();
                $table->uuid('default_gift_card_liability_account_id')->nullable();
                $table->uuid('default_cash_over_short_account_id')->nullable();
                $table->boolean('auto_post_sales')->default(true);
                $table->boolean('auto_post_purchases')->default(true);
                $table->timestamps();
                
                $table->index('workspace_id');
            });
        }

        // Delivery Notes
        if (!Schema::hasTable('delivery_notes')) {
            Schema::create('delivery_notes', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('customer_id')->nullable();
                $table->uuid('warehouse_id')->nullable();
                $table->uuid('delivered_by')->nullable();
                $table->string('delivery_no');
                $table->string('status')->default('pending');
                $table->text('delivery_address')->nullable();
                $table->string('contact_person')->nullable();
                $table->string('contact_phone')->nullable();
                $table->date('delivery_date')->nullable();
                $table->text('notes')->nullable();
                $table->timestamp('delivered_at')->nullable();
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->index('customer_id');
                $table->index('warehouse_id');
            });
        }

        // Delivery Note Items
        if (!Schema::hasTable('delivery_note_items')) {
            Schema::create('delivery_note_items', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('delivery_note_id');
                $table->uuid('item_id');
                $table->string('item_name');
                $table->decimal('quantity', 10, 3)->default(0);
                $table->timestamps();
                
                $table->index('delivery_note_id');
                $table->index('item_id');
            });
        }

        // Fiscal Years
        if (!Schema::hasTable('fiscal_years')) {
            Schema::create('fiscal_years', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->date('year_start');
                $table->date('year_end');
                $table->boolean('is_active')->default(true);
                $table->boolean('is_closed')->default(false);
                $table->timestamp('closed_at')->nullable();
                $table->timestamps();
                
                $table->index('workspace_id');
            });
        }

        // GL Entries
        if (!Schema::hasTable('gl_entries')) {
            Schema::create('gl_entries', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('account_id');
                $table->uuid('fiscal_year_id')->nullable();
                $table->uuid('cost_center_id')->nullable();
                $table->date('posting_date');
                $table->decimal('debit', 15, 2)->default(0);
                $table->decimal('credit', 15, 2)->default(0);
                $table->string('party_type')->nullable();
                $table->string('party_id')->nullable();
                $table->string('voucher_type')->nullable();
                $table->string('voucher_id')->nullable();
                $table->string('voucher_number')->nullable();
                $table->string('against_voucher_type')->nullable();
                $table->string('against_voucher_id')->nullable();
                $table->text('remarks')->nullable();
                $table->boolean('is_opening')->default(false);
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->index('account_id');
            });
        }

        // Cost Centers
        if (!Schema::hasTable('cost_centers')) {
            Schema::create('cost_centers', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('parent_id')->nullable();
                $table->string('name');
                $table->string('code');
                $table->text('description')->nullable();
                $table->boolean('is_group')->default(false);
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->index('parent_id');
            });
        }

        // Variations
        if (!Schema::hasTable('variations')) {
            Schema::create('variations', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->string('name');
                $table->string('slug');
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->unique(['workspace_id', 'slug']);
            });
        }

        // Variation Values
        if (!Schema::hasTable('variation_values')) {
            Schema::create('variation_values', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('variation_id');
                $table->string('value');
                $table->integer('sort_order')->default(0);
                $table->timestamps();
                
                $table->index('variation_id');
            });
        }

        // Customer Groups
        if (!Schema::hasTable('customer_groups')) {
            Schema::create('customer_groups', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->string('name');
                $table->text('description')->nullable();
                $table->integer('discount_percent')->default(0);
                $table->boolean('is_default')->default(false);
                $table->timestamps();
                
                $table->index('workspace_id');
            });
        }

        // Day End Sessions
        if (!Schema::hasTable('day_end_sessions')) {
            Schema::create('day_end_sessions', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('user_id');
                $table->date('session_date');
                $table->decimal('opening_cash', 15, 2)->default(0);
                $table->decimal('closing_cash', 15, 2)->default(0);
                $table->decimal('expected_cash', 15, 2)->default(0);
                $table->decimal('variance', 15, 2)->default(0);
                $table->text('notes')->nullable();
                $table->string('status')->default('open');
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->index('user_id');
            });
        }

        // Payments
        if (!Schema::hasTable('payments')) {
            Schema::create('payments', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('sale_id')->nullable();
                $table->uuid('received_by')->nullable();
                $table->decimal('amount', 15, 2)->default(0);
                $table->string('method'); // cash, card, mobile_money, etc.
                $table->string('reference')->nullable();
                $table->timestamp('voided_at')->nullable();
                $table->text('void_reason')->nullable();
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->index('sale_id');
            });
        }

        // Customer Credit Transactions
        if (!Schema::hasTable('customer_credit_transactions')) {
            Schema::create('customer_credit_transactions', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('customer_id');
                $table->uuid('created_by')->nullable();
                $table->string('type'); // credit, debit
                $table->decimal('amount', 15, 2)->default(0);
                $table->decimal('balance_after', 15, 2)->default(0);
                $table->string('reference_type')->nullable();
                $table->string('reference_id')->nullable();
                $table->text('notes')->nullable();
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->index('customer_id');
            });
        }

        // Coupon Codes
        if (!Schema::hasTable('coupon_codes')) {
            Schema::create('coupon_codes', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->string('code');
                $table->text('description')->nullable();
                $table->string('discount_type'); // percentage, fixed
                $table->decimal('discount_value', 10, 2)->default(0);
                $table->integer('max_uses')->nullable();
                $table->integer('max_uses_per_account')->nullable();
                $table->integer('times_used')->default(0);
                $table->timestamp('valid_from')->nullable();
                $table->timestamp('valid_until')->nullable();
                $table->boolean('is_active')->default(true);
                $table->json('applicable_tiers')->nullable();
                $table->integer('min_billing_cycle')->nullable();
                $table->timestamps();
                
                $table->index('workspace_id');
            });
        }

        // Employee Profiles
        if (!Schema::hasTable('employee_profiles')) {
            Schema::create('employee_profiles', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->uuid('workspace_id');
                $table->uuid('user_id');
                $table->string('employee_name');
                $table->string('employee_code')->nullable();
                $table->string('employment_type')->nullable();
                $table->string('employment_status')->default('active');
                $table->string('department')->nullable();
                $table->string('designation')->nullable();
                $table->date('hire_date')->nullable();
                $table->date('termination_date')->nullable();
                $table->decimal('base_salary', 15, 2)->default(0);
                $table->string('salary_frequency')->nullable();
                $table->text('address')->nullable();
                $table->text('notes')->nullable();
                $table->timestamps();
                
                $table->index('workspace_id');
                $table->index('user_id');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employee_profiles');
        Schema::dropIfExists('coupon_codes');
        Schema::dropIfExists('customer_credit_transactions');
        Schema::dropIfExists('payments');
        Schema::dropIfExists('day_end_sessions');
        Schema::dropIfExists('customer_groups');
        Schema::dropIfExists('variation_values');
        Schema::dropIfExists('variations');
        Schema::dropIfExists('cost_centers');
        Schema::dropIfExists('gl_entries');
        Schema::dropIfExists('fiscal_years');
        Schema::dropIfExists('delivery_note_items');
        Schema::dropIfExists('delivery_notes');
        Schema::dropIfExists('accounting_settings');
        Schema::dropIfExists('chart_of_accounts');
        Schema::dropIfExists('account_groups');
        Schema::dropIfExists('efris_configurations');
        Schema::dropIfExists('customer_contacts');
        Schema::dropIfExists('customer_addresses');
        Schema::dropIfExists('purchase_payments');
        Schema::dropIfExists('stock_movements');
    }
};
