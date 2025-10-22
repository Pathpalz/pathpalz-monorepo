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
            $table->string('size')->nullable();
            $table->decimal('weight', 15, 2)->nullable();
            $table->decimal('height', 15, 2)->nullable();
            $table->decimal('width', 15, 2)->nullable();
            $table->decimal('length', 15, 2)->nullable();
            $table->decimal('volume', 15, 2)->nullable();
            $table->string('colour')->nullable();
            $table->string('colour_code')->nullable();
            $table->string('weight_unit')->nullable();
            $table->string('dimension_unit')->nullable();
            $table->string('volume_unit')->nullable();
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
            $table->dropColumn('size');
            $table->dropColumn('colour');
            $table->dropColumn('colour_code');
            $table->dropColumn('weight');
            $table->dropColumn('height');
            $table->dropColumn('width');
            $table->dropColumn('length');
            $table->dropColumn('volume');
            $table->dropColumn('weight_unit');
            $table->dropColumn('dimension_unit');
            $table->dropColumn('volume_unit');
        });
    }
};
