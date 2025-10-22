<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListSubCategoryRequest;
use App\Http\Requests\StoreSubCategoryRequest;
use App\Services\Admin\AdminSubCategoryService;
use App\Services\SubCategoryService;
use Exception;
use Illuminate\Http\JsonResponse;

class AdminSubCategoryController extends Controller
{
    public function __construct(protected AdminSubCategoryService $subCategoryService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param ListSubCategoryRequest $request
     * @return JsonResponse
     */
    public function index(ListSubCategoryRequest $request): JsonResponse
    {
        $withCategory = filter_var($request->query('with_category', false), FILTER_VALIDATE_BOOLEAN);
        $sub_categories = $this->subCategoryService->getAll($withCategory, $request->query('per_page', 15));
        return response()->json($sub_categories);
    }

    /**
     *
     * @param StoreSubCategoryRequest $request
     * @return JsonResponse
     */
    public function store(StoreSubCategoryRequest $request): JsonResponse
    {
        $token = $request->bearerToken();

        try {
            $sub_category = $this->subCategoryService->create($request->validated(), $token);
            return response()->json(['message' => "Sub category created successfully", 'data' => $sub_category], 201);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param string $subCategory
     * @return JsonResponse
     */
    public function show(string $subCategory): JsonResponse
    {
        $subCategory = $this->subCategoryService->findByIdOrUuid($subCategory);
        if (!$subCategory) {
            return response()->json(['message' => 'Sub category not found.'], 404);
        }
        return response()->json($subCategory);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param StoreSubCategoryRequest $request
     * @param string $subCategory
     * @return JsonResponse
     */
    public function update(StoreSubCategoryRequest $request, string $subCategory): JsonResponse
    {
        try {
            $subCategory = $this->subCategoryService->findByIdOrUuid($subCategory);
            if (!$subCategory) {
                return response()->json(['message' => 'Sub category not found.'], 404);
            }
            $subCategory = $this->subCategoryService->update($subCategory, $request->validated());
            return response()->json(['message' => "Sub category updated successfully", 'data' => $subCategory]);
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
        $subCategory = $this->subCategoryService->findByIdOrUuid($slug);
        if (!$subCategory) {
            return response()->json(['message' => 'Sub category not found.'], 404);
        }
        $this->subCategoryService->delete($subCategory);
        return response()->json(['message' => "Sub category deleted successfully"]);
    }
}
