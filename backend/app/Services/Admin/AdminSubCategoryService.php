<?php

namespace App\Services\Admin;

use App\Models\SubCategory;
use App\Services\CategoryService;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use Exception;
use Illuminate\Support\Str;

class AdminSubCategoryService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;

    public function __construct(protected CategoryService $categoryService)
    {}

    /**
     * @throws Exception
     */
    public function create(array $data, string $token): SubCategory
    {
        $category = $this->categoryService->findByIdOrUuid($data['category']);
        if (!$category) {
            throw new Exception('Category not found');
        }

        return SubCategory::create([
            'slug' => Str::uuid(),
            'name' => $data['name'],
            'description' => $data['description'],
            'business_id' => request()->user['id'],
            'category_id' => $category->id
        ]);
    }

    public function update(SubCategory $sub_category, array $data): SubCategory
    {
        $category = $this->categoryService->findByIdOrUuid($data['category']);
        if (!$category) {
            throw new Exception('Category not found');
        }

        $sub_category->update([
            'name' => $data['name'],
            'description' => $data['description'],
            'category_id' => $category->id
        ]);
        return $sub_category;
    }

    public function findByIdOrUuid($subCategoryId)
    {
        $query = SubCategory::query()->where('id', $subCategoryId)
            ->orWhere('slug', $subCategoryId);
        $this->dbQuery($query);
        return $query->with('category')
            ->first();
    }

    public function delete(SubCategory $sub_category): void
    {
        $sub_category->delete();
    }

    public function getAll(bool $withCategory = false, int $perPage = 15): object
    {
        $query = SubCategory::query();
        $this->dbQuery($query);
        return $query->paginate($perPage);
    }
}
