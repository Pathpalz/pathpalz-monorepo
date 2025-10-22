<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up()
    {
        Schema::create('deliveries', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('storefront_id');
            $table->unsignedBigInteger('driver_id')->nullable();
            $table->unsignedBigInteger('order_id')->nullable();
            $table->enum('status', ['pending', 'accepted', 'order_received_from_store', 'out_for_delivery', 'delivered', 'canceled'])
                  ->default('pending');
            $table->decimal('current_latitude', 10, 8)->nullable();
            $table->decimal('current_longitude', 11, 8)->nullable();
            $table->decimal('driver_latitude', 10, 8)->nullable();
            $table->decimal('driver_longitude', 11, 8)->nullable();
            $table->timestamps();

            // Foreign keys
            $table->foreign('storefront_id')->references('id')->on('storefronts')->onDelete('cascade');
            $table->foreign('driver_id')->references('id')->on('users')->onDelete('set null');
            $table->foreign('order_id')->references('id')->on('orders')->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::dropIfExists('deliveries');
    }
};
