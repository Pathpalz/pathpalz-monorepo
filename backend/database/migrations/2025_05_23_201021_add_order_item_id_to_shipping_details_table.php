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
        Schema::table('shipping_details', function (Blueprint $table) {
            $table->unsignedBigInteger('order_item_id')->after('order_id');
            $table->foreign('order_item_id', 'fk_shipping_details_order_item')
                ->references('id')
                ->on('order_items')
                ->cascadeOnDelete();
            $table->string('driver_plate_number')->after('longitude')->nullable();
            $table->string('driver_name')->after('driver_plate_number')->nullable();
            $table->string('driver_phone')->after('driver_name')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('shipping_details', function (Blueprint $table) {
            $table->dropForeign('fk_shipping_details_order_item');
            $table->dropColumn('order_item_id');
            $table->dropColumn('driver_plate_number');
            $table->dropColumn('driver_name');
            $table->dropColumn('driver_phone');
        });
    }
};
