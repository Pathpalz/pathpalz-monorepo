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
        Schema::table('storefronts', function (Blueprint $table) {
            //
            $table->string('store_email')->nullable();
            $table->string('store_address')->nullable();
            $table->string('store_phone_number')->nullable();
        });
    }

};
