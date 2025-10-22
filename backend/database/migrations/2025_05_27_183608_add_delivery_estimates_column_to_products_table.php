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
        Schema::table('products', function (Blueprint $table) {
            $table->smallInteger('local_delivery_estimate')->default(0)->after('is_global');
            $table->smallInteger('global_delivery_estimate')->default(0)->after('local_delivery_estimate');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn('local_delivery_estimate');
            $table->dropColumn('global_delivery_estimate');
        });
    }
};
