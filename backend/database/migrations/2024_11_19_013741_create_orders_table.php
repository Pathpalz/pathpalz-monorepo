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
       Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->uuid('slug');
            $table->string('order_number')->unique();
            $table->decimal('total_price', 15, 2);
            $table->string('currency')->default('USD');
            $table->foreignId('shipping_option_id')->constrained('shipping_options');
            $table->enum('status', [
                'processing',
                'confirmed',
                'shipped',
                'in transit',
                'delivered',
                'delayed',
                'cancelled',
                'returned'
            ])->default('processing');
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('cart_id')->nullable()->constrained('carts')->onDelete('set null');
            $table->json('items')->nullable();
            $table->dateTime('delivery_date')->nullable();
            $table->integer('total_local_estimated_delivery_time')->default(0);
            $table->integer('total_foreign_estimated_delivery_time')->default(0);
            $table->integer('total_estimated_delivery_time')->default(0);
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
        Schema::dropIfExists('orders');
    }
};
