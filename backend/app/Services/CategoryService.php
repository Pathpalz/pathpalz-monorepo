<?php

namespace App\Services;

use App\Models\Category;

class CategoryService
{
    public function findByIdOrUuid($categoryId)
    {
        return Category::query()
            ->where('id', $categoryId)
            ->orWhere('slug', $categoryId)
            ->with('subCategories')
            ->first();
    }

    public function getAll(bool $withSubCategories = false, int $perPage = 15): object
    {
        return Category::query()->paginate($perPage);
    }
}
