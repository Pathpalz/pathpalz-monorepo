<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Models\ProductTag;
use App\Traits\ProductTagTrait;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminProductTagController extends Controller
{
    use ProductTagTrait;

    public function index(Request $request): JsonResponse
    {
        $request->validate([
            'per_page' => 'integer|min:1|max:100',
        ]);
        $perPage = $request->query('per_page', 30);
        $productTags = ProductTag::query()->paginate($perPage);
        return response()->json($productTags);
    }

    public function listTagActions(): JsonResponse
    {
        return response()->json(['data' => $this->getTagActions()]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|unique:product_tags,name|max:255',
            'description' => 'nullable|string',
            'action_type' => 'nullable|string',
            'action_data' => 'nullable|json',
            'is_active' => 'boolean',
        ]);

        $productTag = ProductTag::query()->create([
            'name' => $request->name,
            'slug' => Str::uuid(),
            'description' => $request->description,
            'action_type' => $request->action_type,
            'action_data' => $request->action_data ? json_decode($request->action_data, true) : null,
            'is_active' => $request->has('is_active'),
        ]);

        return response()->json(['message' => 'Product tag created successfully.', 'data' => $productTag]);
    }

    public function update(Request $request, ProductTag $productTag): JsonResponse
    {
        $request->validate([
            'name' => 'required|unique:product_tags,name,' . $productTag->id . '|max:255',
            'description' => 'nullable|string',
            'action_type' => 'nullable|string',
            'action_data' => 'nullable|json',
            'is_active' => 'boolean',
        ]);

        $productTag->update([
            'name' => $request->name,
            'description' => $request->description,
            'action_type' => $request->action_type,
            'action_data' => $request->action_data ? json_decode($request->action_data, true) : null,
            'is_active' => $request->has('is_active'),
        ]);

        return response()->json(['message' => 'Product tag updated successfully.', 'data' => $productTag]);
    }

    public function destroy(ProductTag $productTag): JsonResponse
    {
        $productTag->delete();
        return response()->json(['message' => 'Product tag deleted successfully.']);
    }
}
