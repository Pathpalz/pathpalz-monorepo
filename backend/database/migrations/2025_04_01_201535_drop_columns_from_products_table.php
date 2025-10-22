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
        if (Schema::hasColumn('products', 'colour')) {
            Schema::table('products', function (Blueprint $table) {
                $table->dropColumn('colour');
            });
        }
        if (Schema::hasColumn('products', 'size')) {
            Schema::table('products', function (Blueprint $table) {
                $table->dropColumn('size');
            });
        }
        if (Schema::hasColumn('products', 'colour_code')) {
            Schema::table('products', function (Blueprint $table) {
                $table->dropColumn('colour_code');
            });
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        if (!Schema::hasColumn('products', 'colour')) {
            Schema::table('products', function (Blueprint $table) {
                $table->string('colour')->nullable();
            });
        }
        if (!Schema::hasColumn('products', 'size')) {
            Schema::table('products', function (Blueprint $table) {
                $table->string('size')->nullable();
            });
        }
        if (!Schema::hasColumn('products', 'colour_code')) {
            Schema::table('products', function (Blueprint $table) {
                $table->string('colour_code')->nullable();
            });
        }
    }
};
