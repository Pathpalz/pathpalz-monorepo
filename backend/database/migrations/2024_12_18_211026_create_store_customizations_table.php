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
        Schema::create('store_customizations', function (Blueprint $table) {
            $table->id();
            $table->string('store_id')->nullable();
            $table->foreignId('business_id')->nullable()->constrained('users')->onDelete('set null');
            $table->string('header_text')->nullable();
            $table->string('header_color')->nullable();
            $table->string('headline_text')->nullable();
            $table->string('headline_text_color')->nullable();
            $table->text('headline_description')->nullable();
            $table->string('headline_background_image')->nullable();
            $table->string('footer_text')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('store_customizations');
    }
};
