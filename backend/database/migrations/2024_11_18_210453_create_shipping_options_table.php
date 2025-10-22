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
        Schema::create('shipping_options', function (Blueprint $table) {
            $table->id();
            $table->uuid('slug')->unique();
            $table->string('name')->unique();
            $table->string('code')->nullable();
            $table->decimal('price', 15, 2);
            $table->string('currency')->default('USD');
            $table->integer('estimated_delivery_time')->nullable()->comment("in days");
            $table->string('description')->nullable();
            $table->boolean('status')->default(1);
            $table->integer('last_updated_by');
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
        Schema::dropIfExists('shipping_options');
    }
};
