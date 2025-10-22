<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListCategoryRequest;
use App\Http\Requests\StoreCategoryRequest;
use App\Services\Admin\AdminCategoryService;
use App\Services\CategoryService;
use Exception;
use Illuminate\Http\JsonResponse;

class AdminCategoryController extends Controller
{
    protected AdminCategoryService $categoryService;

    public function __construct(AdminCategoryService $categoryService)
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
     *
     * @param StoreCategoryRequest $request
     * @return JsonResponse
     * @throws Exception
     */
    public function store(StoreCategoryRequest $request): JsonResponse
    {
        // Retrieve Bearer token from the request header
        $token = $request->bearerToken();

        try{
            $category = $this->categoryService->create($request->validated(), $token);
            return response()->json(['message' => "Category created successfully", 'data' => $category], 201);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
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

    /**
     * Update the specified resource in storage.
     *
     * @param StoreCategoryRequest $request
     * @param string $category
     * @return JsonResponse
     */
    public function update(StoreCategoryRequest $request, string $category): JsonResponse
    {
        try {
            $category = $this->categoryService->findByIdOrUuid($category);
            if (!$category) {
                return response()->json(['message' => 'Category not found.'], 404);
            }
            $category = $this->categoryService->update($category, $request->validated());
            return response()->json(['message' => "Category updated successfully", 'data' => $category]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param string $slug
     * @return JsonResponse
     */
    public function destroy(string $slug): JsonResponse
    {
        $category = $this->categoryService->findByIdOrUuid($slug);
        if (!$category) {
            return response()->json(['message' => 'Category not found.'], 404);
        }
        $this->categoryService->delete($category);
        return response()->json(['message' => "Category deleted successfully"]);
    }
}
