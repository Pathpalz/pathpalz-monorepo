<?php

namespace App\Imports;

use App\Models\Category;
use App\Models\SubCategory;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithBatchInserts;
use Maatwebsite\Excel\Concerns\WithChunkReading;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class SubCategoryImport implements ToModel, WithHeadingRow, WithBatchInserts, WithChunkReading
{
    public function __construct(private array $user)
    {}

    public function model(array $row): ?SubCategory
    {
        if ($row['name'] == '') {
            return null;
        }
        $categoryId = $this->getCategoryId($row['category']);

        if (! $this->checkRecordExist($row['name']) && !is_null($categoryId)) {
            return new SubCategory([
                'slug' => Str::uuid(),
                'name' => $row['name'],
                'description' => $row['description'],
                'category_id' => $categoryId,
                'business_id' => $this->user['id']
            ]);
        } else {
            return null;
        }
    }

    private function getCategoryId($category): ?int
    {
        return Category::query()->where('name', $category)->first()?->id;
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
        return DB::table('sub_categories')->where('name', $name)->where('business_id', $this->user['id'])->exists();
    }
}
