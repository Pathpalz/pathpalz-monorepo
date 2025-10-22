<?php
namespace App\Services;

use App\Models\GiftCard;
use App\Models\GiftCardUser;
use Illuminate\Database\Eloquent\Model;
use App\Traits\GetAuthUserProfileTrait;

class GiftCardService
{
    use GetAuthUserProfileTrait;

    /**
     * @throws \Exception
     */
    public function getGiftCardPerId($id): Model
    {
        $id = (int) $id;
        $giftCard = GiftCard::query()->where('id', $id)->first();

        if (!$giftCard) {
            throw new \Exception("GiftCard with ID {$id} not found.");
        }

        return $giftCard;
    }

    public function getReceivedGiftCards($email, $code)
    {
        return GiftCardUser::query()
            ->active()
            ->where('email', $email)
            ->where('code', $code)
            ->get();
    }
    
    
    public function getGiftCardsByOccasion(string $occasion)
    {
        return GiftCard::with('occassion')
            ->whereHas('occassion', function ($query) use ($occasion) {
                $query->where('occasion', 'like', '%' . $occasion . '%');
            })
            ->active()
            ->get();
    }

    public function getGiftCardsByPrice(?float $min = null, ?float $max = null)
    {
        $query = GiftCard::with('occassion')->active();

        if (!is_null($min)) {
            $query->where('amount', '>=', $min);
        }

        if (!is_null($max)) {
            $query->where('amount', '<=', $max);
        }

        return $query->get();
    }
}
