export interface AdminGeneralStatisticsResponse {
	total_users: number;
	total_businesses: number;
	total_gift_cards_created: number;
	total_active_gift_cards_created: number;
	purchasedGiftCardStats: number;
	total_transaction_count: number;
	total_paid_amount: string;
	total_reversed_amount: string;
	total_revenue: number;
}

export interface AdminMonthlyBreakdown {
	platform: number;
	user: number;
	business: number;
	guest: number;
}

export interface AdminYearlyOnboardStatisticsResponse {
	jan: AdminMonthlyBreakdown;
	feb: AdminMonthlyBreakdown;
	mar: AdminMonthlyBreakdown;
	apr: AdminMonthlyBreakdown;
	may: AdminMonthlyBreakdown;
	jun: AdminMonthlyBreakdown;
	jul: AdminMonthlyBreakdown;
	aug: AdminMonthlyBreakdown;
	sep: AdminMonthlyBreakdown;
	oct: AdminMonthlyBreakdown;
	nov: AdminMonthlyBreakdown;
	dec: AdminMonthlyBreakdown;
}

export interface IncomeStatisticsResponse {
	jan: number;
	feb: number;
	mar: number;
	apr: number;
	may: number;
	jun: number;
	jul: number;
	aug: number;
	sep: number;
	oct: number;
	nov: number;
	dec: number;
}

export interface BusinessMonthlyBreakdown {
	platform: number;
	user: number;
	business: number;
	guest: number;
}

export interface BusinessGeneralStatisticsResponse {
	total_sales: number;
	total_pending_orders: number;
	total_amount: number;
}
export interface BiddingStatisticsResponse {
	total_bids: number,
			total_won_bids: number,
			total_lost_bids: number,
}
export interface BusinessYearlySalesStatisticsResponse {
	jan: BusinessMonthlyBreakdown;
	feb: BusinessMonthlyBreakdown;
	mar: BusinessMonthlyBreakdown;
	apr: BusinessMonthlyBreakdown;
	may: BusinessMonthlyBreakdown;
	jun: BusinessMonthlyBreakdown;
	jul: BusinessMonthlyBreakdown;
	aug: BusinessMonthlyBreakdown;
	sep: BusinessMonthlyBreakdown;
	oct: BusinessMonthlyBreakdown;
	nov: BusinessMonthlyBreakdown;
	dec: BusinessMonthlyBreakdown;
}
