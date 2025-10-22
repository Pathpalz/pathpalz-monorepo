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
        Schema::create('kycs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('identity_card')->nullable();
            $table->string('identity_card_no')->nullable();
            $table->string('nationality')->nullable();
            $table->enum('marital_status', ['single', 'married', 'divorced', 'widowed'])->nullable();
            $table->string('business_registration_number')->nullable(); 
            $table->string('business_registration_certificate')->nullable(); 
            $table->string('utility_bill')->nullable(); 
            $table->string('proof_of_address')->nullable(); 
            $table->boolean('isVerify')->default(false);
            $table->enum('status', ['pending', 'active', 'rejected'])->default('pending');
            $table->text('status_description')->nullable();
            $table->timestamps();
        });
    }


};
