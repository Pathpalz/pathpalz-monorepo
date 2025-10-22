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
        Schema::create('cities', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('name')->index();
            $table->string('url', 50)->nullable();
            $table->double('latitude');
            $table->double('longitude');
            $table->char('state_code', 3)->nullable();
            $table->char('country_code', 2)->nullable();
            $table->unique(['country_code', 'state_code', 'name'], 'country_state_name_unique_7759795');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('cities');
    }
};
