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
        Schema::create('business_cards', function (Blueprint $table) {
            $table->id();
            $table->uuid('slug')->unique(); 
            $table->string('business_card_logo')->nullable();
            $table->string('business_id')->nullable();
            $table->string('store_id_id')->nullable();
            $table->string('store_name')->nullable();
            $table->string('store_name_color')->default('black');
            $table->string('store_website')->default('.com');
            $table->string('store_website_color')->default('black');
            $table->string('store_address')->nullable();
            $table->string('store_address_color')->default('black');
            $table->string('card_background_color')->default('black');
            $table->string('image')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('business_cards');
    }
};
