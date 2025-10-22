<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        
        DB::statement("
            UPDATE media m
            JOIN products p ON m.model_id = p.slug
            SET m.model_id = p.id
            WHERE m.model_type = 'App\\\\Models\\\\Product'
              AND m.model_id REGEXP '[a-zA-Z]'
        ");
    }

    public function down(): void
    {
       
        DB::statement("
            UPDATE media m
            JOIN products p ON m.model_id = p.id
            SET m.model_id = p.slug
            WHERE m.model_type = 'App\\\\Models\\\\Product'
              AND m.model_id REGEXP '^[0-9]+$'
        ");
    }
};
