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
        Schema::table('orders', function (Blueprint $table) {
            $table->decimal('sub_total', 15, 2)->after('order_number');
            $table->decimal('shipping_cost', 15, 2)->after('sub_total')->default(0);
            $table->decimal('gift_card_amount', 15, 2)->after('shipping_cost')->default(0);
            $table->foreignId('gift_card_id')->nullable()->after('status')->constrained('gift_cards')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn(['sub_total', 'shipping_cost', 'gift_card_amount', 'gift_card_id']);
            $table->dropForeign(['gift_card_id']);
        });
    }
};
