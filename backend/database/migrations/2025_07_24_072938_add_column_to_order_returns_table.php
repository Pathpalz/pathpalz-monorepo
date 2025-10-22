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
        Schema::table('order_returns', function (Blueprint $table) {
            $table->decimal('item_amount', 15, 2);
            $table->foreignId('driver_id')->nullable()->constrained('users', 'id');
            $table->foreignId('shipping_detail_id')->nullable()->constrained('shipping_details', 'id');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('order_returns', function (Blueprint $table) {
            $table->dropColumn('item_amount');
            $table->dropForeign(['driver_id']);
            $table->dropColumn('driver_id');
            $table->dropForeign(['shipping_detail_id']);
            $table->dropColumn('shipping_detail_id');
        });
    }
};
