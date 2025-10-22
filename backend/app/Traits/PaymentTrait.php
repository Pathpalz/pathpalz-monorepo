<?php

namespace App\Traits;

use App\Models\PaymentTransaction;

trait PaymentTrait
{
    public function checkIfNotificationHasBeenProcessed($signature): bool
    {
        return PaymentTransaction::query()->where('signature', '=', $signature)
            ->exists();
    }

    public function generateTransactionSignature($transaction_content, $key): string
    {
        return hash_hmac('sha512', $transaction_content, $key);
    }
}
