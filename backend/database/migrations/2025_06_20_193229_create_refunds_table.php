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
        Schema::create('refunds', function (Blueprint $table) {
            $table->id();
            $table->uuid('slug')->unique();
            $table->foreignId('payment_transaction_id')->constrained('payment_transactions')->onDelete('cascade');
            $table->string('refund_ref')->nullable()->unique()->comment('Reference from the payment gateway for this refund');
            $table->decimal('amount', 10, 2);
            $table->string('status')->default('pending')->comment('e.g., pending, successful, failed, cancelled');
            $table->text('reason')->nullable();
            $table->foreignId('initiated_by_user_id')->nullable()->constrained('users')->onDelete('set null'); // Admin who initiated the refund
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
        Schema::dropIfExists('refunds');
    }
};
