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
        Schema::create('auctions', function (Blueprint $table) {
            $table->id();
            $table->uuid('slug')->unique();
            $table->string('name');
            $table->string('condition')->default('new');
            $table->text('description')->nullable();
            $table->decimal('number_of_items', 15, 2)->default(1);
            $table->string('brand_name')->nullable();
            $table->string('material')->nullable();
            $table->string('colour')->nullable();
            $table->text('rule')->nullable();
            $table->decimal('start_price', 15, 2)->default(0);
            $table->decimal('reserve_price', 15, 2)->nullable();
            $table->decimal('estimated_value', 15, 2)->default(0);
            $table->decimal('bid_increment', 15, 2)->default(0);
            $table->dateTime('start_time')->nullable();
            $table->dateTime('end_time')->nullable();
            $table->string('status')->default('draft');
            $table->foreignId('product_id')->nullable()->constrained('products', 'id')->onDelete('set null');
            $table->foreignId('category_id')->constrained('auction_categories', 'id');
            $table->foreignId('business_id')->constrained('users')->onDelete('cascade');
            $table->timestamps();
            $table->unique(['name', 'business_id']);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('auctions');
    }
};
