<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('product_storefront', function (Blueprint $table) {
            $table->id(); 
            $table->unsignedBigInteger('storefront_id');
            $table->unsignedBigInteger('product_id');
            $table->timestamps();  

            // Foreign key constraints
            $table->foreign('storefront_id')->references('id')->on('storefronts')->onDelete('cascade');
            $table->foreign('product_id')->references('id')->on('products')->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::dropIfExists('product_storefront');
    }
};