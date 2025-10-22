<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        $tableName = 'products';

        Schema::table($tableName, function (Blueprint $table) {
            $table->text('new_description')->nullable();
        });

        DB::table($tableName)->chunkById(1000, function ($rows) use ($tableName) {
            foreach ($rows as $row) {
                DB::table($tableName)
                    ->where('id', $row->id)
                    ->update(['new_description' => $row->description]);
            }
        });

        Schema::table($tableName, function (Blueprint $table) {
            $table->dropColumn('description');
        });

        Schema::table($tableName, function (Blueprint $table) {
            $table->longText('description')->nullable();
        });

        DB::table($tableName)->chunkById(1000, function ($rows) use ($tableName) {
            foreach ($rows as $row) {
                DB::table($tableName)
                    ->where('id', $row->id)
                    ->update(['description' => $row->new_description]);
            }
        });

        Schema::table($tableName, function (Blueprint $table) {
            $table->dropColumn('new_description');
        });
    }

    public function down()
    {
        $tableName = 'products';

        Schema::table($tableName, function (Blueprint $table) {
            $table->longText('old_description_temp')->nullable();
        });

        DB::table($tableName)->chunkById(1000, function ($rows) use ($tableName) {
            foreach ($rows as $row) {
                DB::table($tableName)
                    ->where('id', $row->id)
                    ->update(['old_description_temp' => $row->description]);
            }
        });

        Schema::table($tableName, function (Blueprint $table) {
            $table->dropColumn('description');
        });

        Schema::table($tableName, function (Blueprint $table) {
            $table->text('description')->nullable();
        });

        DB::table($tableName)->chunkById(1000, function ($rows) use ($tableName) {
            foreach ($rows as $row) {
                DB::table($tableName)
                    ->where('id', $row->id)
                    ->update(['description' => $row->old_description_temp]);
            }
        });

        Schema::table($tableName, function (Blueprint $table) {
            $table->dropColumn('old_description_temp');
        });
    }
};
