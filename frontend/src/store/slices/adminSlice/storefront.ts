import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "@/store/api";
import { appAdminService, appBusinessService, appService } from "@/services/axios";
import { AppDispatch } from "@/store/configureStore";

const initialState = {
	storefronts: {
		data: {
			current_page: 1,
			data: [],
			first_page_url: "",
			from: 1,
			last_page: 1,
			last_page_url: "",
			links: [
				{
					url: null,
					label: "&laquo; Previous",
					active: false,
				},
				{
					url: "",
					label: "1",
					active: true,
				},
				{
					url: null,
					label: "Next &raquo;",
					active: false,
				},
			],
			next_page_url: null,
			path: "",
			per_page: 30,
			prev_page_url: null,
			to: 1,
			total: 0,
		},
		loading: false,
		errors: {},
	},
};

const Storefront_Slice = createSlice({
	name: "AdminStorefront",
	initialState,
	reducers: {
		initiateGetStorefronts: (store) => {
			store.storefronts.loading = true;
		},
		getStorefrontsSuccessful: (store, action) => {
			store.storefronts.loading = false;
			store.storefronts.data = action.payload;
		},
		getStorefrontsFailed: (store) => {
			store.storefronts.loading = false;
		},
	},
});

export const storefrontReducer = Storefront_Slice.reducer;
const {
	initiateGetStorefronts,
	getStorefrontsFailed,
	getStorefrontsSuccessful,
} = Storefront_Slice.actions;

export const GetStorefronts =
	({
		perPage = 30,
		with_products,
	}: {
		perPage?: number;
		with_products?: string;
	}) =>
	(dispatch: AppDispatch) => {
		const queryParams: Record<string, string | number> = { perPage };
		// Add parameters dynamically if they are provided
		if (with_products) queryParams.with_products = with_products;

		const queryString = new URLSearchParams(
			Object.entries(queryParams).reduce((acc, [key, value]) => {
				acc[key] = value.toString();
				return acc;
			}, {} as Record<string, string>)
		).toString();
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `getAllStorefrontAndProducts?${queryString}`,
				method: "GET",
				headers: { "Content-Type": "application/json" },
				onStart: initiateGetStorefronts.type,
				onSuccess: getStorefrontsSuccessful.type,
				onError: getStorefrontsFailed.type,
			})
		);
	};
