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
        Schema::create('auction_bids', function (Blueprint $table) {
            $table->id();
            $table->uuid('slug')->unique();
            $table->decimal('current_bid', 15, 2)->default(0);
            $table->boolean('auto_bid')->default(0);
            $table->decimal('maximum_bid_amount', 15, 2)->nullable();
            $table->boolean('bid_winner')->default(false);
            $table->decimal('bid_increment_amount', 15, 2)->default(0);
            $table->string('status')->default('pending');
            $table->foreignId('auction_id')->constrained('auctions', 'id')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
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
        Schema::dropIfExists('auction_bids');
    }
};
