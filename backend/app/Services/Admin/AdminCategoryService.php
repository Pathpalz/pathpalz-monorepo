<?php

namespace App\Services\Admin;

use App\Models\Category;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use Exception;
use Illuminate\Support\Str;

class AdminCategoryService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;

    /**
     * @throws Exception
     */
    public function create(array $data, string $token): Category
    {
        return Category::create([
            'slug' => Str::uuid(),
            'name' => $data['name'],
            'description' => $data['description'],
            'business_id' => request()->user['id']
        ]);
    }

    public function update(Category $category, array $data): Category
    {
        $category->update([
            'name' => $data['name'],
            'description' => $data['description']
        ]);
        return $category;
    }

    public function findByIdOrUuid($categoryId)
    {
        $query = Category::query()
            ->where('id', $categoryId)
            ->orWhere('slug', $categoryId);
        $this->dbQuery($query);
        return $query->with('subCategories')
            ->first();
    }

    public function delete(Category $category): void
    {
        $category->delete();
    }

    public function getAll(bool $withSubCategories = false, int $perPage = 15): object
    {
        $query = Category::query();
        $this->dbQuery($query);
        return $query->paginate($perPage);
    }
}
