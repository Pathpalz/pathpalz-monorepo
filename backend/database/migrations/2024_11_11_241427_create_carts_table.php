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
        Schema::create('carts', function (Blueprint $table) {
            $table->id();
            $table->uuid('slug')->unique();
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
            $table->string('session_id')->nullable();
            $table->boolean('status')->default(1);
            $table->decimal('total_price', 17, 2)->default(0);
            $table->decimal('vat', 15, 2)->default(0);
            $table->integer('total_local_estimated_delivery_time')->default(0);
            $table->integer('total_foreign_estimated_delivery_time')->default(0);
            $table->integer('total_estimated_delivery_time')->default(0);
            $table->decimal('discount_amount', 12, 2)->default(0);
            $table->foreignId('discount_code_id')->nullable()->constrained('discount_codes')->onDelete('set null');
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
        Schema::dropIfExists('carts');
    }
};
