import { appBusinessService } from '@/services/axios';
import { apiCallBegan } from '@/store/api';
import { AppDispatch } from '@/store/configureStore';
import generateQueryString from '@/utils/stringifyQueryParams';
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	generalStats: {
		data: {} as BusinessGeneralStatisticsResponse,
		loading: false,
		errors: {},
	},
	yearlySalesStats: {
		data: {} as BusinessYearlySalesStatisticsResponse,
		loading: false,
		errors: {},
	},
	incomeStats: {
		data: {} as IncomeStatisticsResponse,
		loading: false,
		errors: {},
	},
	biddingStats: {
		data: {} as BiddingStatisticsResponse,
		loading: false,
	},
};

const businessOverviewSlice = createSlice({
	name: 'businessOverview',
	initialState,
	reducers: {
		// General Stats
		fetchGeneralStatsStart: (state) => {
			state.generalStats.loading = true;
		},
		fetchGeneralStatsSuccess: (state, action) => {
			state.generalStats.loading = false;
			state.generalStats.data = {
				...state.generalStats.data,
				...action.payload,
			};
		},
		fetchGeneralStatsFailed: (state, action) => {
			state.generalStats.loading = false;
			state.generalStats.errors = action.payload || {};
		},

		// Yearly Onboard Stats
		fetchYearlySalesStatsStart: (state) => {
			state.yearlySalesStats.loading = true;
		},
		fetchYearlySalesStatsSuccess: (state, action) => {
			state.yearlySalesStats.loading = false;
			state.yearlySalesStats.data = action.payload;
		},
		fetchYearlySalesStatsFailed: (state, action) => {
			state.yearlySalesStats.loading = false;
			state.yearlySalesStats.errors = action.payload || {};
		},

		// Income Stats
		fetchIncomeStatsStart: (state) => {
			state.incomeStats.loading = true;
		},
		fetchIncomeStatsSuccess: (state, action) => {
			state.incomeStats.loading = false;
			state.incomeStats.data = action.payload;
		},
		fetchIncomeStatsFailed: (state, action) => {
			state.incomeStats.loading = false;
			state.incomeStats.errors = action.payload || {};
		},
		// Income Stats
		fetchBiddingStatsStart: (state) => {
			state.biddingStats.loading = true;
		},
		fetchBiddingStatsSuccess: (state, action) => {
			state.biddingStats.loading = false;
			state.biddingStats.data = action.payload;
		},
		fetchBiddingStatsFailed: (state) => {
			state.biddingStats.loading = false;
		},
	},
});

export const businessOverviewReducer = businessOverviewSlice.reducer;

export const {
	fetchGeneralStatsStart,
	fetchGeneralStatsSuccess,
	fetchGeneralStatsFailed,
	fetchYearlySalesStatsStart,
	fetchYearlySalesStatsSuccess,
	fetchYearlySalesStatsFailed,
	fetchIncomeStatsStart,
	fetchIncomeStatsSuccess,
	fetchIncomeStatsFailed,
	fetchBiddingStatsFailed,
	fetchBiddingStatsStart,
	fetchBiddingStatsSuccess,
} = businessOverviewSlice.actions;

import {
	AdminGeneralStatisticsResponse,
	AdminYearlyOnboardStatisticsResponse,
	BiddingStatisticsResponse,
	BusinessGeneralStatisticsResponse,
	BusinessYearlySalesStatisticsResponse,
	IncomeStatisticsResponse,
} from '@/interfaces/overview';

// GENERAL STATS
export const GetGeneralStatisticsAction =
	({ start_date, end_date }: { start_date?: string; end_date?: string }) =>
	(dispatch: AppDispatch) => {
		const queryParams: Record<string, string> = {};
		if (start_date) queryParams.start_date = start_date;
		if (end_date) queryParams.end_date = end_date;

		const queryString = generateQueryString(queryParams);

		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `dashboard/statistics?${queryString}`,
				method: 'GET',
				onStart: fetchGeneralStatsStart.type,
				onSuccess: fetchGeneralStatsSuccess.type,
				onError: fetchGeneralStatsFailed.type,
				headers: { 'Content-Type': 'application/json' },
			})
		);
	};

// YEARLY ONBOARD STATS
export const GetYearlySalesStatisticsAction =
	({ year }: { year?: string | number }) =>
	(dispatch: AppDispatch) => {
		const queryParams = year ? `?year=${year}` : '';

		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `dashboard/yearly-sales-stats${queryParams}`,
				method: 'GET',
				onStart: fetchYearlySalesStatsStart.type,
				onSuccess: fetchYearlySalesStatsSuccess.type,
				onError: fetchYearlySalesStatsFailed.type,
				headers: { 'Content-Type': 'application/json' },
			})
		);
	};
export const GetProductAndOrderStatisticsAction =
	({ slug }: { slug?: string }) =>
	(dispatch: AppDispatch) => {
		const queryParams: Record<string, string | number> = {};
		if (slug) queryParams.slug = slug;

		const queryString = generateQueryString(queryParams);

		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `dashboard/product-and-order-stats?${queryString}`,
				method: 'GET',
				onStart: fetchYearlySalesStatsStart.type,
				onSuccess: fetchYearlySalesStatsSuccess.type,
				onError: fetchYearlySalesStatsFailed.type,
				headers: { 'Content-Type': 'application/json' },
			})
		);
	};
export const GetStoreInventoryStatisticsAction =
	({ slug, product }: { slug?: string; product?: string }) =>
	(dispatch: AppDispatch) => {
		const queryParams: Record<string, string | number> = {};
		if (slug) queryParams.slug = slug;
		if (product) queryParams.product = product;

		const queryString = generateQueryString(queryParams);

		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `dashboard/inventory-stats?${queryString}`,
				method: 'GET',
				onStart: fetchGeneralStatsStart.type,
				onSuccess: fetchGeneralStatsSuccess.type,
				onError: fetchGeneralStatsFailed.type,
				headers: { 'Content-Type': 'application/json' },
			})
		);
	};
export const GetYearlyAuctionStatisticsAction =
	({ year, slug }: { year?: string | number; slug?: string }) =>
	(dispatch: AppDispatch) => {
		const queryParams: Record<string, string | number> = {};
		if (year) queryParams.year = year;
		if (slug) queryParams.slug = slug;

		const queryString = generateQueryString(queryParams);

		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `dashboard/auction-bid-stats?${queryString}`,
				method: 'GET',
				onStart: fetchBiddingStatsStart.type,
				onSuccess: fetchBiddingStatsSuccess.type,
				onError: fetchBiddingStatsFailed.type,
				headers: { 'Content-Type': 'application/json' },
			})
		);
	};

// INCOME STATS
export const GetIncomeStatisticsAction =
	({ year }: { year?: string | number }) =>
	(dispatch: AppDispatch) => {
		const queryParams = year ? `?year=${year}` : '';

		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `dashboard/yearly-income-stats${queryParams}`,
				method: 'GET',
				onStart: fetchIncomeStatsStart.type,
				onSuccess: fetchIncomeStatsSuccess.type,
				onError: fetchIncomeStatsFailed.type,
				headers: { 'Content-Type': 'application/json' },
			})
		);
	};
