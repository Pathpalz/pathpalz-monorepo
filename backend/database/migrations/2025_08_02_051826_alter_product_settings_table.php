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
        Schema::table('product_settings', function (Blueprint $table) {
            $table->dropColumn(['local_delivery_estimate', 'global_delivery_estimate']);
            $table->smallInteger('local_delivery_estimate_from')->after('id')->default(0);
            $table->smallInteger('local_delivery_estimate_to')->after('local_delivery_estimate_from')->default(0);
            $table->smallInteger('global_delivery_estimate_from')->after('local_delivery_estimate_to')->default(0);
            $table->smallInteger('global_delivery_estimate_to')->after('global_delivery_estimate_from')->default(0);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('product_settings', function (Blueprint $table) {
            $table->dropColumn(['local_delivery_estimate_from', 'local_delivery_estimate_to', 'global_delivery_estimate_from', 'global_delivery_estimate_to']);
            $table->smallInteger('local_delivery_estimate')->after('id')->default(0);
            $table->smallInteger('global_delivery_estimate')->after('local_delivery_estimate')->default(0);
        });
    }
};
