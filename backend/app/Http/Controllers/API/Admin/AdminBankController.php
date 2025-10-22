<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Services\Admin\AdminBankService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminBankController extends Controller
{
    protected AdminBankService $adminBankService;
    public function __construct(AdminBankService $adminBankService)
    {
        $this->adminBankService = $adminBankService;
    }

    public function index(Request $request): JsonResponse
    {
        $validatedData = $request->validate([
            'per_page' => 'nullable|integer|min:1|max:1000',
            'search' => 'nullable|string|max:255',
            'currency' => 'nullable|string|max:3',
        ]);

        $banks = $this->adminBankService->getAllBanks($validatedData);
        return response()->json($banks);
    }

    public function show($bankSlug): JsonResponse
    {
        $bank = $this->adminBankService->getBank($bankSlug);
        if (!$bank) {
            return response()->json(['message' => 'Bank not found'], 404);
        }
        return response()->json(['message' => "Details of bank: $bankSlug", 'data' => $bank]);
    }

    public function update(Request $request, string $bankSlug): JsonResponse
    {
        $validatedData = $request->validate([
            'account_name' => 'required|string|max:255',
            'account_number' => 'required|string|digits_between:10,12',
            'bank_code' => 'required|string|max:10',
            'bank_name' => 'required|string|max:255',
            'currency' => 'required|string|size:3',
        ]);

        $bank = $this->adminBankService->getBank($bankSlug);
        if (!$bank) {
            return response()->json(['message' => 'Bank not found'], 404);
        }

        $bank = $this->adminBankService->updateBank($bank, $validatedData);
        return response()->json(['message' => "Bank $bankSlug updated successfully", 'data' => $bank]);
    }

    public function destroy(string $bankSlug): JsonResponse
    {
        $bank = $this->adminBankService->getBank($bankSlug);
        if (!$bank) {
            return response()->json(['message' => 'Bank not found'], 404);
        }

        $this->adminBankService->deleteBank($bank);
        return response()->json(['message' => "Bank $bankSlug deleted successfully"]);
    }
}
