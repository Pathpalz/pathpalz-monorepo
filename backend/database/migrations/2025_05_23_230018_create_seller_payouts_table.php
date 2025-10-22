<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('seller_payouts', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('transaction_ref')->index()->unique();
            $table->string('payment_ref')->nullable();
            $table->decimal('amount_paid', 40, 4)->default(0);
            $table->decimal('total_payable', 40, 4)->default(0);
            $table->timestamp('date');
            $table->string('status')->default('pending');
            $table->string('platform')->default('web');
            $table->string('currency')->default('USD');
            $table->string('payment_method')->default('account_transfer');
            $table->string('description')->nullable();
            $table->string('signature')->nullable();
            $table->foreignId('payment_gateway_option_id')->nullable()->constrained('payment_gateway_options')->onDelete('set null');
            $table->foreignId('buyer_id')->nullable()->constrained('users')->onDelete('set null');
            $table->foreignId('order_id')->nullable()->constrained('orders')->onDelete('set null');
            $table->foreignId('order_item_id')->nullable()->constrained('orders')->onDelete('set null');
            $table->foreignId('paid_by')->nullable()->constrained('users')->onDelete('CASCADE');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('buyer_payouts');
    }
};
