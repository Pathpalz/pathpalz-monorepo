<?php

namespace App\Imports;

use App\Models\Category;
use App\Models\Product;
use App\Models\SubCategory;
use App\Traits\ProductTrait;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Maatwebsite\Excel\Concerns\Importable;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\SkipsOnError;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithBatchInserts;
use Maatwebsite\Excel\Concerns\WithChunkReading;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;
use Maatwebsite\Excel\Validators\Failure;
use Random\RandomException;

class ProductImport implements ToModel, SkipsEmptyRows, WithHeadingRow, WithValidation, SkipsOnFailure, SkipsOnError, WithBatchInserts, WithChunkReading
{
    use Importable;
    use ProductTrait;

    /**
     * @var array|Failure[]
     */
    private array $failures;
    private \Throwable $errors;

    public function __construct(private array $user)
    {}

    /**
     * @throws RandomException
     */
    public function model(array $row): ?Product
    {
        $category = $this->getCategory($row['category']);
        $categoryId = $category?->id;
        if (is_null($categoryId)) {
            $this->failures[] = new Failure($row['id'], 'Category does not exist.', ['Category does not exist.'], []);
            return null;
        }

        $subCategoryId = $this->getSubCategoryId($categoryId, $row['sub_category']);
        if (is_null($subCategoryId)) {
            $this->failures[] = new Failure($row['id'], 'Subcategory does not exist.', ['Subcategory does not exist.'], []);
            return null;
        }

        if (!$this->recordExist($this->user['id'], $row['name'], $row['sku'], $categoryId, $subCategoryId)) {
            return new Product([
                'slug' => Str::uuid(),
                'name' => $row['name'],
                'description' => $row['description'],
                'sku' => $this->generateProductSKU($row['name'], $category),
                'price' => $row['price'],
                'qty' => $row['qty'],
                'brand' => $row['brand'],
                'category_id' => $categoryId,
                'sub_category_id' => $subCategoryId,
                'business_id' => $this->user['id']
            ]);
        } else {
            $this->failures[] = new Failure($row['id'], 'Record', ['Record on row ' . $row['id'] . ' already exists.'], []);
            return null;
        }
    }

    private function getCategory($category): ?Category
    {
        return Category::where('name', $category)->first();
    }

    private function getSubCategoryId($categoryId, $subCategory): ?int
    {
        return SubCategory::query()->where('name', $subCategory)
            ->where('category_id', $categoryId)->first()?->id;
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

    private function recordExist($user_id, $name, $sku, $category_id, $sub_category_id): bool
    {
        return Product::query()
            ->orWhere('business_id', $user_id)
            ->where('name', $name)
            ->where('sku', $sku)
            ->where('category_id', $category_id)
            ->where('sub_category_id', $sub_category_id)
            ->exists();
    }

    public function rules(): array
    {
        return [
            'name' => ['required', Rule::unique('products', 'name')->where('business_id', $this->user['id'])],
            'sku' => ['required', Rule::unique('products', 'sku')->where('business_id', $this->user['id'])],
            'description' => ['nullable', 'string'],
            'price' => ['required', 'decimal:0,2'],
            'qty' => ['required', 'numeric'],
            'brand' => ['nullable', 'string'],
        ];
    }

    public function onFailure(Failure ...$failures): void
    {
        $this->failures = $failures;
    }

    public function onError(\Throwable $e): void
    {
        $this->errors = $e;
    }
}
