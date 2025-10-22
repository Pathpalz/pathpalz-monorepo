<?php

namespace App\Services;

use App\Http\Requests\ListWishlistRequest;
use App\Models\Wishlist;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use Exception;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class WishlistService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;

    /**
     * @throws Exception
     */
    public function create(array $data): Wishlist
    {
        $productService = new ProductService();
        $product = $productService->findByIdOrUuid($data['product']);
        if (!$product) {
            throw new Exception('Product not found');
        }
        return Wishlist::create([
            'slug' => Str::uuid(),
            'session_id' => session()->getId(),
            'product_id' => $product->id,
            'user_id' => request()->user['id']
        ]);
    }

    public function findByIdOrUuid($wishlistId)
    {
        return Wishlist::query()->where('id', $wishlistId)
            ->orWhere('slug', $wishlistId)
            ->where('user_id', request()->user['id'])
            ->first();
    }

    public function delete(Wishlist $wishlist): void
    {
        $wishlist->delete();
    }

    public function getAll(ListWishlistRequest $request): object
    {
        $perPage = $request->query('per_page', 15);

        $query = Wishlist::query();
        if ($request->query('from') && $request->query('to')) {
            $from = Carbon::parse($request->query('from'));
            $to = Carbon::parse($request->query('to'));
            $query->whereBetween('created_at', [$from, $to]);
        }

        if ($request->query('search')) {
            $query->whereHas('product', function ($query) use ($request) {
                $query->where('name', 'like', '%' . $request->query('search') . '%');
            });
        }

        return $query->where('user_id', request()->user['id'])
            ->with(['product'])
            ->paginate($perPage);
    }
}
