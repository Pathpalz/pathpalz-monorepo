<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('biz_card_payment_checker', function (Blueprint $table) {
            // Drop the wrong unique constraint on business_id
            $table->dropUnique(['business_id']);
            // Add unique constraint to storefront_id
            $table->unique('storefront_id');
        });
    }

    public function down()
    {
        Schema::table('biz_card_payment_checker', function (Blueprint $table) {
            $table->dropUnique(['storefront_id']);
            $table->unique('business_id');
        });
    }
};
