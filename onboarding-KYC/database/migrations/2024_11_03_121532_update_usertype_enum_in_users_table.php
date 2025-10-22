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
        // Modify the ENUM values for the usertype column
        DB::statement("ALTER TABLE users MODIFY COLUMN usertype ENUM('user', 'business', 'platform') NOT NULL DEFAULT 'user'");
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        // Revert to the original ENUM values
        DB::statement("ALTER TABLE users MODIFY COLUMN usertype ENUM('user', 'business') NOT NULL DEFAULT 'user'");
    }
};
