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
        Schema::create('gift_card_orders', function (Blueprint $table) {
            $table->id();
            $table->uuid('slug')->unique();
            $table->string('for')->default('self');
            $table->integer('quantity')->default(1);
            $table->string('delivery_channel')->default('email');
            $table->string('message')->nullable();
            $table->dateTime('delivery_date')->nullable();
            $table->json('delivery_emails')->nullable();
            $table->string('name')->nullable();
            $table->boolean('buy_now')->default(true);
            $table->decimal('total_price', 15, 2);
            $table->string('currency')->default('USD');
            $table->string('status')->default('pending');
            $table->foreignId('gift_card_id')->constrained('gift_cards', 'id')->onDelete('cascade');
            $table->foreignId('user_id')->constrained('users', 'id')->onDelete('cascade');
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
        Schema::dropIfExists('gift_card_orders');
    }
};
