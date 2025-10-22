<?php

namespace App\Console\Commands;

use App\Enums\OrderStatusEnum;
use App\Models\User;
use App\Notifications\AdminReminderToPaySellerNotification;
use Carbon\Carbon;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Symfony\Component\Console\Command\Command as CommandAlias;

class PromptToAdminToPaySellerConfirmedPurchases extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'palsync:prompt-admin-to-pay-seller-confirmed-purchases';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Notify admin to pay seller confirmed purchases within Seven days.';

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $orderItemsToPayout = DB::table('order_items')
            ->whereNotNull('product_id')
            ->leftJoin('seller_payouts', function ($join) {
                $join->on('order_items.id', '=', 'seller_payouts.order_item_id')
                    ->whereNull('seller_payouts.deleted_at');
            })
            ->leftJoin('products', 'order_items.product_id', '=', 'products.id')
            ->where('order_items.status', OrderStatusEnum::Completed->value)
            ->whereRaw('DATEDIFF(?, order_items.completed_date) >= ?', [Carbon::now()->toDateString(), 7])
            ->where(function ($query) {
                $query->whereNull('seller_payouts.id')
                    ->orWhere('seller_payouts.status', '!=', 'successful');
            })
            ->get();
        //TODO::CHECK IF THE BUYER DIDN'T RETURN THE ITEM OR GIVE BAD FEEDBACK
        $platform_admins = User::query()->where('usertype', 'platform')->get();
        foreach ($orderItemsToPayout as $orderItem) {
            $seller = User::query()->where('id', $orderItem->business_id)->first();
            if (!$seller) {
                continue;
            } else {
                $platform_admins->notify(new AdminReminderToPaySellerNotification(
                    $orderItem, $seller->first_name.' '.$seller->last_name)
                );
            }
        }
        return CommandAlias::SUCCESS;
    }
}
