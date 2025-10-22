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
        Schema::create('biz_card_payment_checker', function (Blueprint $table) {
            $table->id();

            // A business can appear many times (one per storefront) → no unique here
            $table->unsignedBigInteger('business_id');

            $table->boolean('has_used_free_trial')->default(false);
            $table->unsignedBigInteger('unused_paid_slot')->default(0);
            $table->timestamps();
            $table->softDeletes();

            // FK to users
            $table->foreign('business_id')
                ->references('id')
                ->on('users')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('biz_card_payment_checker');
    }
};
