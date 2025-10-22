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
        Schema::create('gift_cards', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('description')->nullable();
            $table->unsignedBigInteger('creator_id')->nullable();
            $table->unsignedBigInteger('occasion_id')->nullable();
            $table->decimal('amount', 10, 2);
            $table->string('currency')->default('USD');
            $table->string('code', 50)->unique();
            $table->boolean('is_active')->default(true);
            $table->unsignedBigInteger('storefront_id')->nullable();
            $table->boolean('is_platform_wide')->default(false);
            $table->timestamps();

            // Foreign key constraints
            $table->foreign('creator_id')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('storefront_id')->references('id')->on('storefronts')->onDelete('cascade');
            $table->foreign('occasion_id')->references('id')->on('occasions')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('gift_cards');
    }
};
