<?php

namespace App\Services;

use App\Models\SubCategory;

class SubCategoryService
{
    public function findByIdOrUuid($subCategoryId)
    {
        return SubCategory::query()->where('id', $subCategoryId)
            ->orWhere('slug', $subCategoryId)
            ->with('category')
            ->first();
    }

    public function getAll(bool $withCategory = false, int $perPage = 15, $category = null): object
    {
        $query = SubCategory::query();
        if (isset($category)) {
            $query->whereHas('category', function ($query) use ($category) {
                $query->where('slug', $category);
            });
        }
        return $query->paginate($perPage);
    }
}
