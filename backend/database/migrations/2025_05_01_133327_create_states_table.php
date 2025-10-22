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
        Schema::create('states', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('name')->index();
            $table->char('code', 3)->index();
            $table->string('url', 50)->nullable();
            $table->double('latitude');
            $table->double('longitude');
            $table->unsignedInteger('cities');
            $table->unique(['country_code', 'code'], 'country_code_unique_7759701');
            $table->unique(['country_code', 'name'], 'country_name_unique_7759702');
            $table->char('country_code', 2);
            $table->foreign('country_code', 'state_fk_5676589')->references('code')->on('countries');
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
        Schema::dropIfExists('states');
    }
};
