<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Services\OccassionService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;


class AdminOccasionController extends Controller
{
    private OccassionService $occasionService;


    public function __construct(OccassionService $occasionService)
    {
        $this->occasionService = $occasionService;
    }

    public function store(Request $request): JsonResponse
    {
        try {

            // Validate the request
            $validated = $request->validate([
                'occasion' => 'required|string|max:255',
                'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
            ]);

            // Get the token from the request header
            $token = $request->header('Authorization');

            // Call the service to handle the creation
            $occasion = $this->occasionService->create($validated + ['image' => $request->file('image')], $token);

            return response()->json([
                'message' => "Occasion created successfully",
                'data' => $occasion,
            ], 201);

        } catch (Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
            ], 422);
        }
    }



   public function getOccassions(Request $request)
    {
       // $token = $request->bearerToken();
        $occassion = $this->occasionService->getOccassions();

        return response()->json([
            'message' => "Occasions retrieved successfully",
            'data' => $occassion,
        ], 200);
    }
}
