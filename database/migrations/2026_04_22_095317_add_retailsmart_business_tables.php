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
        // Extend workspaces table with RetailSmart fields (only if they don't exist)
        Schema::table('workspaces', function (Blueprint $table) {
            if (!Schema::hasColumn('workspaces', 'business_type')) {
                $table->string('business_type')->nullable();
            }
            if (!Schema::hasColumn('workspaces', 'country')) {
                $table->string('country')->nullable();
            }
            if (!Schema::hasColumn('workspaces', 'currency')) {
                $table->string('currency')->default('USD');
            }
            if (!Schema::hasColumn('workspaces', 'date_format')) {
                $table->string('date_format')->default('Y-m-d');
            }
            if (!Schema::hasColumn('workspaces', 'time_format')) {
                $table->string('time_format')->default('H:i');
            }
            if (!Schema::hasColumn('workspaces', 'timezone')) {
                $table->string('timezone')->default('UTC');
            }
            if (!Schema::hasColumn('workspaces', 'tax_rate')) {
                $table->decimal('tax_rate', 5, 2)->default(0);
            }
            if (!Schema::hasColumn('workspaces', 'tax_inclusive')) {
                $table->boolean('tax_inclusive')->default(false);
            }
            if (!Schema::hasColumn('workspaces', 'efris_enabled')) {
                $table->boolean('efris_enabled')->default(false);
            }
            if (!Schema::hasColumn('workspaces', 'efris_tin')) {
                $table->string('efris_tin')->nullable();
            }
            if (!Schema::hasColumn('workspaces', 'efris_token')) {
                $table->string('efris_token')->nullable();
            }
            if (!Schema::hasColumn('workspaces', 'setup_completed_at')) {
                $table->timestamp('setup_completed_at')->nullable();
            }
        });

        // RetailSmart business tables
        if (!Schema::hasTable('customers')) {
            Schema::create('customers', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->string('name');
                $table->string('email')->nullable();
                $table->string('phone')->nullable();
                $table->text('address')->nullable();
                $table->string('tax_number')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->softDeletes();
                
                $table->unique(['workspace_id', 'email']);
            });
        }

        if (!Schema::hasTable('categories')) {
            Schema::create('categories', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->string('name');
                $table->string('slug');
                $table->text('description')->nullable();
                $table->timestamps();
                $table->softDeletes();
                
                $table->unique(['workspace_id', 'slug']);
            });
        }

        if (!Schema::hasTable('items')) {
            Schema::create('items', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('category_id')->nullable()->constrained('categories')->onDelete('set null');
                $table->foreignUuid('brand_id')->nullable()->constrained('brands')->onDelete('set null');
                $table->string('name');
                $table->string('sku');
                $table->text('description')->nullable();
                $table->decimal('cost', 10, 2)->default(0);
                $table->decimal('price', 10, 2)->default(0);
                $table->integer('stock_quantity')->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->softDeletes();
                
                $table->unique(['workspace_id', 'sku']);
            });
        }

        if (!Schema::hasTable('sales')) {
            Schema::create('sales', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('customer_id')->nullable()->constrained('customers')->onDelete('set null');
                $table->foreignUuid('user_id')->constrained('users')->onDelete('cascade');
                $table->string('invoice_number');
                $table->decimal('subtotal', 10, 2)->default(0);
                $table->decimal('tax', 10, 2)->default(0);
                $table->decimal('total', 10, 2)->default(0);
                $table->string('status')->default('pending');
                $table->timestamps();
                $table->softDeletes();
                
                $table->unique(['workspace_id', 'invoice_number']);
            });
        }

        if (!Schema::hasTable('sale_items')) {
            Schema::create('sale_items', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('sale_id')->constrained('sales')->onDelete('cascade');
                $table->foreignUuid('item_id')->constrained('items')->onDelete('restrict');
                $table->integer('quantity')->default(1);
                $table->decimal('unit_price', 10, 2);
                $table->decimal('total', 10, 2);
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('warehouses')) {
            Schema::create('warehouses', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->string('name');
                $table->string('location')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->softDeletes();
            });
        }

        if (!Schema::hasTable('inventory_locations')) {
            Schema::create('inventory_locations', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('warehouse_id')->constrained('warehouses')->onDelete('cascade');
                $table->foreignUuid('item_id')->constrained('items')->onDelete('cascade');
                $table->integer('quantity')->default(0);
                $table->timestamps();
                
                $table->unique(['workspace_id', 'warehouse_id', 'item_id']);
            });
        }

        if (!Schema::hasTable('suppliers')) {
            Schema::create('suppliers', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->string('name');
                $table->string('email')->nullable();
                $table->string('phone')->nullable();
                $table->text('address')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->softDeletes();
            });
        }

        if (!Schema::hasTable('purchases')) {
            Schema::create('purchases', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('supplier_id')->constrained('suppliers')->onDelete('restrict');
                $table->foreignUuid('user_id')->constrained('users')->onDelete('cascade');
                $table->string('purchase_order_number');
                $table->decimal('subtotal', 10, 2)->default(0);
                $table->decimal('tax', 10, 2)->default(0);
                $table->decimal('total', 10, 2)->default(0);
                $table->string('status')->default('pending');
                $table->timestamps();
                $table->softDeletes();
                
                $table->unique(['workspace_id', 'purchase_order_number']);
            });
        }

        if (!Schema::hasTable('purchase_items')) {
            Schema::create('purchase_items', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('purchase_id')->constrained('purchases')->onDelete('cascade');
                $table->foreignUuid('item_id')->constrained('items')->onDelete('restrict');
                $table->integer('quantity')->default(1);
                $table->decimal('unit_cost', 10, 2);
                $table->decimal('total', 10, 2);
                $table->timestamps();
            });
        }

        // Brands
        if (!Schema::hasTable('brands')) {
            Schema::create('brands', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->string('name');
                $table->string('slug');
                $table->string('image_url')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->softDeletes();
                
                $table->unique(['workspace_id', 'slug']);
            });
        }

        // Stock Movements
        if (!Schema::hasTable('stock_movements')) {
            Schema::create('stock_movements', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('item_id')->constrained('items')->onDelete('cascade');
                $table->foreignUuid('warehouse_id')->nullable()->constrained('warehouses')->onDelete('set null');
                $table->decimal('quantity', 10, 2);
                $table->string('type'); // purchase, sale, adjustment, transfer, etc.
                $table->string('voucher_type')->nullable();
                $table->string('voucher_id')->nullable();
                $table->string('voucher_number')->nullable();
                $table->text('remarks')->nullable();
                $table->timestamps();
            });
        }

        // Purchase Payments
        if (!Schema::hasTable('purchase_payments')) {
            Schema::create('purchase_payments', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('purchase_id')->constrained('purchases')->onDelete('cascade');
                $table->decimal('amount', 10, 2);
                $table->string('payment_method');
                $table->date('payment_date');
                $table->text('notes')->nullable();
                $table->timestamps();
            });
        }

        // Customer Addresses
        if (!Schema::hasTable('customer_addresses')) {
            Schema::create('customer_addresses', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('customer_id')->constrained('customers')->onDelete('cascade');
                $table->string('address_line1');
                $table->string('address_line2')->nullable();
                $table->string('city')->nullable();
                $table->string('state')->nullable();
                $table->string('postal_code')->nullable();
                $table->string('country')->nullable();
                $table->boolean('is_default')->default(false);
                $table->timestamps();
            });
        }

        // Customer Contacts
        if (!Schema::hasTable('customer_contacts')) {
            Schema::create('customer_contacts', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('customer_id')->constrained('customers')->onDelete('cascade');
                $table->string('contact_type'); // phone, email, etc.
                $table->string('contact_value');
                $table->string('label')->nullable();
                $table->boolean('is_primary')->default(false);
                $table->timestamps();
            });
        }

        // EFRIS Integration
        if (!Schema::hasTable('efris_configurations')) {
            Schema::create('efris_configurations', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->string('tin');
                $table->string('token')->nullable();
                $table->boolean('enabled')->default(false);
                $table->timestamps();
            });
        }

        // Accounting Models
        if (!Schema::hasTable('account_groups')) {
            Schema::create('account_groups', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->string('name');
                $table->string('code');
                $table->string('type');
                $table->boolean('is_active')->default(true);
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('chart_of_accounts')) {
            Schema::create('chart_of_accounts', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('parent_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->string('name');
                $table->string('code');
                $table->string('root_type');
                $table->string('type');
                $table->boolean('is_active')->default(true);
                $table->boolean('is_system')->default(false);
                $table->decimal('opening_balance', 15, 2)->default(0);
                $table->decimal('balance', 15, 2)->default(0);
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('accounting_settings')) {
            Schema::create('accounting_settings', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('default_receivable_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_payable_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_income_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_cash_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_bank_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_tax_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_cogs_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_stock_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_round_off_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_advance_received_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_cost_center_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_stock_adjustment_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_wip_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_gift_card_liability_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->foreignUuid('default_cash_over_short_account_id')->nullable()->constrained('chart_of_accounts')->onDelete('set null');
                $table->boolean('auto_post_sales')->default(true);
                $table->boolean('auto_post_purchases')->default(true);
                $table->timestamps();
            });
        }

        // Delivery Notes
        if (!Schema::hasTable('delivery_notes')) {
            Schema::create('delivery_notes', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('customer_id')->nullable()->constrained('customers')->onDelete('set null');
                $table->foreignUuid('warehouse_id')->nullable()->constrained('warehouses')->onDelete('set null');
                $table->foreignUuid('delivered_by')->nullable()->constrained('users')->onDelete('set null');
                $table->string('delivery_no');
                $table->string('status')->default('pending');
                $table->text('delivery_address')->nullable();
                $table->string('contact_person')->nullable();
                $table->string('contact_phone')->nullable();
                $table->date('delivery_date')->nullable();
                $table->text('notes')->nullable();
                $table->timestamp('delivered_at')->nullable();
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('delivery_note_items')) {
            Schema::create('delivery_note_items', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('delivery_note_id')->constrained('delivery_notes')->onDelete('cascade');
                $table->foreignUuid('item_id')->constrained('items')->onDelete('restrict');
                $table->string('item_name');
                $table->decimal('quantity', 10, 3)->default(0);
                $table->timestamps();
            });
        }

        // Accounting - GL Entries
        if (!Schema::hasTable('fiscal_years')) {
            Schema::create('fiscal_years', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->date('year_start');
                $table->date('year_end');
                $table->boolean('is_active')->default(true);
                $table->boolean('is_closed')->default(false);
                $table->timestamp('closed_at')->nullable();
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('gl_entries')) {
            Schema::create('gl_entries', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('account_id')->constrained('chart_of_accounts')->onDelete('restrict');
                $table->foreignUuid('fiscal_year_id')->nullable()->constrained('fiscal_years')->onDelete('set null');
                $table->foreignUuid('cost_center_id')->nullable()->constrained('cost_centers')->onDelete('set null');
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
            });
        }

        if (!Schema::hasTable('cost_centers')) {
            Schema::create('cost_centers', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('parent_id')->nullable()->constrained('cost_centers')->onDelete('set null');
                $table->string('name');
                $table->string('code');
                $table->text('description')->nullable();
                $table->boolean('is_group')->default(false);
                $table->boolean('is_active')->default(true);
                $table->timestamps();
            });
        }

        // Item Variations
        if (!Schema::hasTable('variations')) {
            Schema::create('variations', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->string('name');
                $table->string('slug');
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                
                $table->unique(['workspace_id', 'slug']);
            });
        }

        if (!Schema::hasTable('variation_values')) {
            Schema::create('variation_values', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('variation_id')->constrained('variations')->onDelete('cascade');
                $table->string('value');
                $table->integer('sort_order')->default(0);
                $table->timestamps();
            });
        }

        // Customer Groups
        if (!Schema::hasTable('customer_groups')) {
            Schema::create('customer_groups', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->string('name');
                $table->text('description')->nullable();
                $table->integer('discount_percent')->default(0);
                $table->boolean('is_default')->default(false);
                $table->timestamps();
            });
        }

        // Day End Sessions
        if (!Schema::hasTable('day_end_sessions')) {
            Schema::create('day_end_sessions', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('user_id')->constrained('users')->onDelete('cascade');
                $table->date('session_date');
                $table->decimal('opening_cash', 15, 2)->default(0);
                $table->decimal('closing_cash', 15, 2)->default(0);
                $table->decimal('expected_cash', 15, 2)->default(0);
                $table->decimal('variance', 15, 2)->default(0);
                $table->text('notes')->nullable();
                $table->string('status')->default('open');
                $table->timestamps();
            });
        }

        // Payments
        if (!Schema::hasTable('payments')) {
            Schema::create('payments', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('sale_id')->nullable()->constrained('sales')->onDelete('cascade');
                $table->foreignUuid('received_by')->nullable()->constrained('users')->onDelete('set null');
                $table->decimal('amount', 15, 2)->default(0);
                $table->string('method'); // cash, card, mobile_money, etc.
                $table->string('reference')->nullable();
                $table->timestamp('voided_at')->nullable();
                $table->text('void_reason')->nullable();
                $table->timestamps();
            });
        }

        // Customer Credit Transactions
        if (!Schema::hasTable('customer_credit_transactions')) {
            Schema::create('customer_credit_transactions', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('customer_id')->constrained('customers')->onDelete('cascade');
                $table->foreignUuid('created_by')->nullable()->constrained('users')->onDelete('set null');
                $table->string('type'); // credit, debit
                $table->decimal('amount', 15, 2)->default(0);
                $table->decimal('balance_after', 15, 2)->default(0);
                $table->string('reference_type')->nullable();
                $table->string('reference_id')->nullable();
                $table->text('notes')->nullable();
                $table->timestamps();
            });
        }

        // Coupon Codes
        if (!Schema::hasTable('coupon_codes')) {
            Schema::create('coupon_codes', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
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
            });
        }

        // Employee Profiles (simplified)
        if (!Schema::hasTable('employee_profiles')) {
            Schema::create('employee_profiles', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('workspace_id')->constrained('workspaces')->onDelete('cascade');
                $table->foreignUuid('user_id')->constrained('users')->onDelete('cascade');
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
        Schema::dropIfExists('brands');
        Schema::dropIfExists('purchase_items');
        Schema::dropIfExists('purchases');
        Schema::dropIfExists('suppliers');
        Schema::dropIfExists('inventory_locations');
        Schema::dropIfExists('warehouses');
        Schema::dropIfExists('sale_items');
        Schema::dropIfExists('sales');
        Schema::dropIfExists('items');
        Schema::dropIfExists('categories');
        Schema::dropIfExists('customers');
        
        Schema::table('workspaces', function (Blueprint $table) {
            $table->dropColumn([
                'business_type', 'country', 'currency', 'date_format', 'time_format',
                'timezone', 'tax_rate', 'tax_inclusive', 'efris_enabled',
                'efris_tin', 'efris_token', 'setup_completed_at'
            ]);
        });
    }
};
