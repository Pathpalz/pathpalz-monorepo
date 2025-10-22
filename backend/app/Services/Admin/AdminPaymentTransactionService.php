<?php

namespace App\Services\Admin;

use App\Models\Order;
use App\Models\PaymentTransaction;
use App\Models\Storefront;
use App\Services\Payment_Integration\PaystackService;
use Exception;
use Illuminate\Support\Carbon;

class AdminPaymentTransactionService
{
    public function getTransactions(array $filterData): \Illuminate\Contracts\Pagination\LengthAwarePaginator
    {
        $perPage = $filterData['per_page'] ?? 15;

        $query = PaymentTransaction::query();
        if (isset($filterData['start_date']) && isset($filterData['end_date'])) {
            $start_date = Carbon::parse($filterData['start_date'])->startOfDay();
            $end_date = Carbon::parse($filterData['end_date'])->endOfDay();
            $query->whereBetween('date', [$start_date, $end_date]);
        }

        if (isset($filterData['status'])) {
            $query->where('status', $filterData['status']);
        }

        return $query->select('slug', 'transaction_ref', 'description', 'date', 'status', 'amount_paid', 'total_payable')
            ->with(['user:id,first_name,last_name'])
            ->paginate($perPage);
    }

    /**
     * @throws \Exception
     */
    public function verifyBankDetails($requestData): array|null
    {
        try {
            // Try paystack verification first
            $paystackService = new PaystackService();
            return $paystackService->resolveBankAccount($requestData['account_number'], $requestData['bank_code']);
        } catch (\Exception $e) {
            // Try stripe verification if Paystack fails
            //TODO: Implement Stripe verification logic here
            throw new Exception("Error resolving bank account: " . $e->getMessage());
        }
    }

    public function findByUuid(string $slug): object|null
    {
        $transaction = PaymentTransaction::query()
            ->where('slug', $slug)
            ->first();

        if ($transaction->payable_type === Order::class) {
            $transaction->load(['paymentGatewayOption', 'payable', 'payable.items', 'payable.items.product',
                'payable.items.variation', 'payable.items.giftCardOrder', 'user'
            ]);
        }

        if ($transaction->payable_type === Storefront::class) {
            $transaction->load(['paymentGatewayOption', 'payable', 'user']);
        }

        return $transaction;
    }
}
