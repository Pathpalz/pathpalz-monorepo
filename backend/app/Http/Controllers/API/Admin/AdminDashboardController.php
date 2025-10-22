<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Models\GiftCard;
use App\Models\GiftCardOrder;
use App\Models\PaymentTransaction;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminDashboardController extends Controller
{
    public function statistics(Request $request): JsonResponse
    {
        $request->validate([
            'start_date' => 'nullable|sometimes|date',
            'end_date' => 'nullable|sometimes|date|after_or_equal:start_date',
        ]);

        $userStats = User::query()->selectRaw("COUNT(*) as total_users,
        COALESCE(COUNT(CASE WHEN usertype = 'business' THEN 1 ELSE NULL END), 0) as total_businesses")->first();

        $giftCardStats = GiftCard::query()->selectRaw("COUNT(*) as total_gift_cards_created,
        COALESCE(COUNT(CASE WHEN is_active = ? THEN 1 ELSE NULL END), 0) as active_gift_cards_created", [true])->first();

        $purchasedGiftCardStats = GiftCardOrder::query()->sum('quantity');

        $transactionStats = PaymentTransaction::query()->selectRaw("COUNT(*) as total_transaction_count,
        COALESCE(SUM(CASE WHEN status = 'successful' THEN amount_paid ELSE 0 END), 0) as total_paid_amount,
        COALESCE(SUM(CASE WHEN status = 'successful' THEN refunded_amount ELSE 0 END), 0) as total_reversed_amount")->first();

        return response()->json([
            'total_users' => $userStats->total_users,
            'total_businesses' => $userStats->total_businesses,
            'total_gift_cards_created' => $giftCardStats->total_gift_cards_created,
            'total_active_gift_cards_created' => $giftCardStats->active_gift_cards_created,
            'purchasedGiftCardStats' => $purchasedGiftCardStats,
            'total_transaction_count' => $transactionStats->total_transaction_count,
            'total_paid_amount' => $transactionStats->total_paid_amount,
            'total_reversed_amount' => $transactionStats->total_reversed_amount,
            'total_revenue' => $transactionStats->total_paid_amount - $transactionStats->total_reversed_amount
        ]);
    }

    public function getYearlyOnboardingStats(Request $request): JsonResponse
    {
        $request->validate([
            'year' => 'nullable|sometimes|numeric',
        ]);

        $year = $request->input('year', date('Y'));

        $monthlyStats = [];
        $userTypes = User::USERTYPE;

        for ($month = 1; $month <= 12; $month++) {
            $monthName = strtolower(date('M', mktime(0, 0, 0, $month, 10)));
            $monthlyStats[$monthName] = array_fill_keys($userTypes, 0);
        }

        $results = DB::table('users')
            ->select(
                DB::raw('DATE_FORMAT(created_at, "%b") as month'),
                'usertype',
                DB::raw('COUNT(*) as count')
            )
            ->whereYear('created_at', $year)
            ->whereIn('usertype', $userTypes)
            ->groupBy(DB::raw('DATE_FORMAT(created_at, "%b")'), 'usertype')
            ->get();

        foreach ($results as $result) {
            $monthName = strtolower($result->month);
            if (isset($monthlyStats[$monthName])) {
                $monthlyStats[$monthName][$result->usertype] = $result->count;
            }
        }

        return response()->json($monthlyStats);
    }

    public function getYearlyIncomeStats(Request $request): JsonResponse
    {
        $request->validate([
            'year' => 'nullable|sometimes|numeric',
        ]);

        $year = $request->input('year', date('Y'));

        $monthlyIncome = [];

        for ($month = 1; $month <= 12; $month++) {
            $monthName = strtolower(date('M', mktime(0, 0, 0, $month, 10)));
            $monthlyIncome[$monthName] = 0;
        }

        $results = DB::table('payment_transactions')
            ->select(
                DB::raw('DATE_FORMAT(created_at, "%b") as month'),
                DB::raw('SUM(amount_paid - refunded_amount) as total_income')
            )
            ->whereYear('created_at', $year)
            ->groupBy(DB::raw('DATE_FORMAT(created_at, "%b")'))
            ->get();

        foreach ($results as $result) {
            $monthName = strtolower($result->month);
            if (isset($monthlyIncome[$monthName])) {
                $monthlyIncome[$monthName] = (float) $result->total_income;
            }
        }

        return response()->json($monthlyIncome);
    }
}
