<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListCategoryRequest;
use App\Services\CategoryService;
use Illuminate\Http\JsonResponse;

class CategoryController extends Controller
{
    protected CategoryService $categoryService;

    public function __construct(CategoryService $categoryService)
    {
        $this->categoryService = $categoryService;
    }

    /**
     * Display a listing of the resource.
     *
     * @param ListCategoryRequest $request
     * @return JsonResponse
     */
    public function index(ListCategoryRequest $request): JsonResponse
    {
        $withSubCategories = filter_var($request->query('with_sub_categories', false), FILTER_VALIDATE_BOOLEAN);
        $categories = $this->categoryService->getAll($withSubCategories, $request->query('per_page', 15));
        return response()->json($categories);
    }

    /**
     * Display the specified resource.
     *
     * @param string $category
     * @return JsonResponse
     */
    public function show(string $category): JsonResponse
    {
        $category = $this->categoryService->findByIdOrUuid($category);
        if (!$category) {
            return response()->json(['message' => 'Category not found.'], 404);
        }
        return response()->json($category);
    }
}
