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
        Schema::table('reviews', function (Blueprint $table) {
            $table->foreignId('variation_id')->constrained('product_variations', 'id')->onDelete('cascade');
            $table->foreignId('gift_card_order_id')->constrained('gift_card_orders', 'id')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('reviews', function (Blueprint $table) {
            $table->dropForeign('reviews_variation_id_foreign');
            $table->dropForeign('reviews_gift_card_order_id_foreign');
        });
    }
};
