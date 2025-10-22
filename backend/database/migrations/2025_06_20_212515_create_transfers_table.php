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
        Schema::create('transfers', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->foreignId('initiated_by_user_id')->nullable()->constrained('users')->onDelete('set null'); // Admin who initiated the transfer
            $table->string('recipient_name');
            $table->string('account_number');
            $table->string('bank_code')->comment('SWIFT/BIC code or similar identifier for the bank');
            $table->string('bank_name');
            $table->decimal('amount', 10, 2);
            $table->string('currency', 3);
            $table->string('gateway_transfer_id')->nullable()->index()->comment('ID from Paystack/Stripe for this transfer/payout');
            $table->string('status')->default('pending')->comment('e.g., pending, successful, failed, reversed');
            $table->text('notes')->nullable();
            $table->foreignId('payment_gateway_option_id')->nullable()->constrained('payment_gateway_options')->onDelete('set null');
            $table->json('gateway_response')->nullable()->comment('Raw response from the payment gateway');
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
        Schema::dropIfExists('transfers');
    }
};
