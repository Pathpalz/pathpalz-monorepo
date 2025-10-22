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
        Schema::create('wallet_transactions', function (Blueprint $table) {
            $table->id();
            $table->string('transaction_ref');
            $table->string('payment_ref')->nullable();
            $table->string('transaction_type')->nullable();
            $table->string('transaction_category')->nullable();
            $table->decimal('amount_paid', 40, 4)->default(0);
            $table->decimal('total_payable', 40, 4)->default(0);
            $table->decimal('settlement_amount', 40, 4)->default(0);
            $table->timestamp('date');
            $table->string('status')->default('pending');
            $table->string('currency')->default('USD');
            $table->string('payment_method')->default('Wallet');
            $table->string('description')->nullable();
            $table->foreignId('wallet_id')->constrained('wallets')->onDelete('cascade');
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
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
        Schema::dropIfExists('wallet_transactions');
    }
};
