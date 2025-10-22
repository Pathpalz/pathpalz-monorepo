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
        if (!Schema::hasTable("banks")) {
            Schema::create('banks', function (Blueprint $table) {
                $table->id();
                $table->string('bankName')->nullable();
                $table->string('account_name')->nullable();
                $table->string('bankCode')->nullable();
                $table->unsignedBigInteger('user_id')->nullable();
                $table->string('account_number');
                $table->string('referenceId')->nullable();
                $table->string('type')->nullable();
                $table->timestamps();
                $table->softDeletes();

                $table->foreign('user_id')
                    ->references('id')
                    ->on('users')
                    ->onDelete('cascade');
            });
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        if (Schema::hasTable("banks")) {
            Schema::dropIfExists("banks");
        }
    }
};
