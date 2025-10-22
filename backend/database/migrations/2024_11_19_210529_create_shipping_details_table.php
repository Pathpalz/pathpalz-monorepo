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
        Schema::create('shipping_details', function (Blueprint $table) {
            $table->id();
            $table->uuid('slug')->unique();
            $table->string('tracking_number')->unique();
            $table->foreignId('order_id')->constrained()->onDelete('cascade');
            $table->string('address_line1');
            $table->string('address_line2')->nullable();
            $table->string('city');
            $table->string('state');
            $table->string('postal_code');
            $table->string('country');
            $table->string('landmark')->nullable();
            $table->text('additional_info')->nullable();
            $table->decimal('shipping_cost', 15, 2);
            $table->string('shipping_cost_currency')->default('USD');
            $table->integer('estimated_delivery_time')->nullable()->comment("in days");
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->dateTime('delivery_date')->nullable();
            $table->dateTime('shipped_at')->nullable();
            $table->string('post_tracking_number')->nullable();
            $table->string('post_logistics_url')->nullable();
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
        Schema::dropIfExists('shipping_details');
    }
};
