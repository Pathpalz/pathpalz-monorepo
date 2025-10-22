<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Services\Admin\AdminVatService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AdminVatController extends Controller
{
    public function __construct(protected AdminVatService $adminVatService)
    {}

    public function index(Request $request): JsonResponse
    {
        return response()->json($this->adminVatService->getListOfVats($request));
    }

    public function listPurchasedItemVats(Request $request): JsonResponse
    {
        return response()->json($this->adminVatService->listPurchasedItemVats($request));
    }

    public function show($slug): JsonResponse
    {
        $vat = $this->adminVatService->getVat($slug);
        if (!$vat) {
            return response()->json(['message' => 'Vat not found'], 404);
        }
        return response()->json($vat);
    }

    public function store(Request $request): JsonResponse
    {
        $this->validateRequest($request);
        $request->validate([
            'country' => 'required|unique:vats,country',
        ]);
        $vat = $this->adminVatService->createVat($request);
        return response()->json(['message' => 'Vat created successfully', 'data' => $vat], 201);
    }

    public function update($slug, Request $request): JsonResponse
    {
        $this->validateRequest($request);
        $request->validate([
            'country' => ['required', Rule::unique('vats', 'country')->ignore($slug, 'slug')],
        ]);
        $vat = $this->adminVatService->getVat($slug);
        if (!$vat) {
            return response()->json(['message' => 'Vat not found'], 404);
        }
        $vat = $this->adminVatService->updateVat($request, $vat);
        return response()->json(['message' => 'Vat updated successfully', 'data' => $vat], 202);
    }

    public function destroy($slug): JsonResponse
    {
        $vat = $this->adminVatService->getVat($slug);
        if (!$vat) {
            return response()->json(['message' => 'Vat not found'], 404);
        }
        $vat->delete();
        return response()->json(['message' => 'Vat deleted successfully']);
    }

    private function validateRequest(Request $request): void
    {
        $request->validate([
            'type' => 'required|in:percentage,amount',
            'currency' => 'nullable',
            'percentage' => [Rule::requiredIf($request->input('type') === 'percentage'), 'numeric'],
            'amount' => [Rule::requiredIf($request->input('type') === 'amount'), 'numeric'],
            'expires_at' => 'nullable|date',
        ]);
    }
}
