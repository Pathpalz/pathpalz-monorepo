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
            $table->dropForeign('orders_shipping_option_id_foreign');
            $table->dropColumn('shipping_option_id');
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->foreignId('shipping_option_id')->nullable()->constrained('shipping_options')->onDelete('set null');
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
            $table->foreignId('shipping_option_id')->constrained('shipping_options');
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->dropForeign('orders_shipping_option_id_foreign');
            $table->dropColumn('shipping_option_id');
        });
    }
};
