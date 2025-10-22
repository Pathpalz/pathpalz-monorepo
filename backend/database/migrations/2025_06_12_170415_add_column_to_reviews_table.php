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
            $table->boolean('show_profile')->default(true)->after('user_id');
            $table->dropForeign('reviews_variation_id_foreign');
            $table->dropForeign('reviews_gift_card_order_id_foreign');
            $table->dropForeign('reviews_product_id_foreign');
            $table->dropColumn(['variation_id', 'gift_card_order_id', 'product_id']);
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
            $table->dropColumn('show_profile');
            $table->foreignId('product_id')->constrained('products', 'id')->onDelete('cascade');
            $table->foreignId('variation_id')->constrained('product_variations', 'id')->onDelete('cascade');
            $table->foreignId('gift_card_order_id')->constrained('gift_card_orders', 'id')->onDelete('cascade');
        });
    }
};
