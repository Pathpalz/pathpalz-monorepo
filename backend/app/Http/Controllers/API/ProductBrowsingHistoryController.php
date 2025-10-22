<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductBrowsingHistory;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;

class ProductBrowsingHistoryController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'session_id' => 'sometimes|nullable|string'
        ]);

        $productId = $request->product_id;
        $session = '';
        if (request()->has('user')) {
            $history = ProductBrowsingHistory::query()->firstOrCreate([
                'user_id' => request()->user['id'],
                'product_id' => $productId,
            ], [
                'user_id' => request()->user['id'],
                'product_id' => $productId
            ]);

        } else {
            if (request()->has('session_id')) {
                $session = request()->session_id;
            } else {
                $session = session()->getId();
            }
            $history = ProductBrowsingHistory::query()->firstOrCreate([
                'session_id' => $session,
                'product_id' => $productId
            ], [
                'session_id' => $session,
                'product_id' => $productId
            ]);
        }

        return response()->json(['message' => 'Browsing history recorded', 'history' => $history, 'session_id' => $session], 201);
    }

    public function index(): JsonResponse
    {
        $sessionId = request()->input('session_id');

        if (request()->has('user')) {
            $history = ProductBrowsingHistory::query()
                ->where('user_id', request()->user['id'])
                ->select('id', 'product_id', 'user_id', 'viewed_at')
                ->with('product:id,name,slug')
                ->latest('viewed_at')
                ->limit(15)
                ->paginate();
        }
        elseif (!empty($sessionId) && request()->missing('user')) {
            $history = ProductBrowsingHistory::query()
                ->where('session_id', $sessionId)
                ->select('id', 'product_id', 'session_id', 'viewed_at')
                ->with('product:id,name,slug')
                ->latest('viewed_at')
                ->limit(15)
                ->paginate();
        } else {
            $history = [];
        }

        return response()->json($history);
    }

    public function clearAll(): JsonResponse
    {
        if (request()->has('user')) {
            ProductBrowsingHistory::query()->where('user_id', request()->user['id'])->delete();
        } elseif (!empty(request()->input('session_id'))) {
            ProductBrowsingHistory::query()->where('session_id', request()->input('session_id'))->delete();
        } else {
            return response()->json(['message' => 'No browsing history found'], 404);
        }

        return response()->json(['message' => 'All browsing history cleared']);
    }
}
