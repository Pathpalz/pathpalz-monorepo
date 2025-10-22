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
            $table->boolean('is_global')->default(false)->after('qty');
            $table->decimal('promo_price', 17, 2)->nullable()->after('price');
            $table->boolean('is_on_promo')->default(false)->after('promo_price');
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
            $table->dropColumn('is_global');
            $table->dropColumn('promo_price');
            $table->dropColumn('is_on_promo');
        });
    }
};
