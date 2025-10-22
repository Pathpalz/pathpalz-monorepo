<?php

namespace App\Imports;

use App\Models\Category;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithBatchInserts;
use Maatwebsite\Excel\Concerns\WithChunkReading;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class CategoryImport implements ToModel, WithHeadingRow, WithBatchInserts, WithChunkReading
{
    public function __construct(private array $user)
    {}

    public function model(array $row): ?Category
    {
        if ($row['name'] == '') {
            return null;
        }

        if (! $this->checkRecordExist($row['name'])){
            return new Category([
                'slug' => Str::uuid(),
                'name' => $row['name'],
                'description' => $row['description']
            ]);
        } else {
            return null;
        }
    }

    public function headingRow(): int
    {
        return 2;
    }

    public function chunkSize(): int
    {
        return 1000;
    }

    public function batchSize(): int
    {
        return 1000;
    }

    public function checkRecordExist($name): bool
    {
        return DB::table('categories')->where('name', $name)->exists();
    }
}
