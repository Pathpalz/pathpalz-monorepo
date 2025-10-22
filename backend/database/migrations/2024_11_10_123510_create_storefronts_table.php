<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('storefronts', function (Blueprint $table) {
            $table->id('id');
            $table->uuid('slug')->unique();
            $table->string('store_image');
            $table->string('name');
            $table->foreignId('business_id')->constrained('users')->onDelete('cascade');
            $table->string('owner_name');
            $table->string('store_name');
            $table->string('store_description');
            $table->string('store_link')->unique();
            $table->timestamps();
            $table->unique(['name', 'business_id']);
        });

    }

    public function down()
    {
        Schema::dropIfExists('storefronts');
    }
};

