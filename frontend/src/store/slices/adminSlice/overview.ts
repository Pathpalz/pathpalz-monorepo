import { appAdminService } from '@/services/axios';
import { apiCallBegan } from '@/store/api';
import { AppDispatch } from '@/store/configureStore';
import generateQueryString from '@/utils/stringifyQueryParams';
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	generalStats: {
		data: {} as AdminGeneralStatisticsResponse ,
		loading: false,
		errors: {},
	},
	yearlyOnboardStats: {
		data: {} as AdminYearlyOnboardStatisticsResponse,
		loading: false,
		errors: {},
	},
	incomeStats: {
		data: {} as IncomeStatisticsResponse,
		loading: false,
		errors: {},
	},
};

const adminOverviewSlice = createSlice({
	name: 'adminOverview',
	initialState,
	reducers: {
		// General Stats
		fetchGeneralStatsStart: (state) => {
			state.generalStats.loading = true;
		},
		fetchGeneralStatsSuccess: (state, action) => {
			state.generalStats.loading = false;
			state.generalStats.data = action.payload;
		},
		fetchGeneralStatsFailed: (state, action) => {
			state.generalStats.loading = false;
			state.generalStats.errors = action.payload || {};
		},

		// Yearly Onboard Stats
		fetchYearlyOnboardStatsStart: (state) => {
			state.yearlyOnboardStats.loading = true;
		},
		fetchYearlyOnboardStatsSuccess: (state, action) => {
			state.yearlyOnboardStats.loading = false;
			state.yearlyOnboardStats.data = action.payload;
		},
		fetchYearlyOnboardStatsFailed: (state, action) => {
			state.yearlyOnboardStats.loading = false;
			state.yearlyOnboardStats.errors = action.payload || {};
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
	},
});

export const adminOverviewReducer = adminOverviewSlice.reducer;

export const {
	fetchGeneralStatsStart,
	fetchGeneralStatsSuccess,
	fetchGeneralStatsFailed,
	fetchYearlyOnboardStatsStart,
	fetchYearlyOnboardStatsSuccess,
	fetchYearlyOnboardStatsFailed,
	fetchIncomeStatsStart,
	fetchIncomeStatsSuccess,
	fetchIncomeStatsFailed,
} = adminOverviewSlice.actions;

import {
  AdminGeneralStatisticsResponse,
  AdminYearlyOnboardStatisticsResponse,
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
				base_url: appAdminService,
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
export const getYearlyOnboardStatisticsAction =
	({ year }: { year?: string | number }) =>
	(dispatch: AppDispatch) => {
		const queryParams = year ? `?year=${year}` : '';

		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `dashboard/yearly-onboarding-stats${queryParams}`,
				method: 'GET',
				onStart: fetchYearlyOnboardStatsStart.type,
				onSuccess: fetchYearlyOnboardStatsSuccess.type,
				onError: fetchYearlyOnboardStatsFailed.type,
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
				base_url: appAdminService,
				subUrl: `dashboard/yearly-income-stats${queryParams}`,
				method: 'GET',
				onStart: fetchIncomeStatsStart.type,
				onSuccess: fetchIncomeStatsSuccess.type,
				onError: fetchIncomeStatsFailed.type,
				headers: { 'Content-Type': 'application/json' },
			})
		);
	};
