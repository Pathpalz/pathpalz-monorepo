<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListSubCategoryRequest;
use App\Services\SubCategoryService;
use Illuminate\Http\JsonResponse;

class SubCategoryController extends Controller
{
    public function __construct(protected SubCategoryService $subCategoryService)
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
        $sub_categories = $this->subCategoryService->getAll($withCategory, $request->query('per_page', 15), $request->query('category'));
        return response()->json($sub_categories);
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
}
