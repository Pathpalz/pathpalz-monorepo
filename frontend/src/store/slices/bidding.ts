import { Auction_BiddingType, CreateNewBidType } from '@/interfaces/bidding';
import {
	appBusinessService,
	appService,
	appUserService,
} from '@/services/axios';
import generateQueryString from '@/utils/stringifyQueryParams';
import { createSlice } from '@reduxjs/toolkit';
import { apiCallBegan } from '../api';
import { AppDispatch } from '../configureStore';

const initialState = {
	allProducts: {
		products: {
			current_page: 1,
			data: [] as Auction_BiddingType[],
			first_page_url: '',
			from: 1,
			last_page: 1,
			last_page_url: '',
			links: [
				{
					url: null,
					label: '&laquo; Previous',
					active: false,
				},
				{
					url: '',
					label: '1',
					active: true,
				},
				{
					url: null,
					label: 'Next &raquo;',
					active: false,
				},
			],
			next_page_url: null,
			path: '',
			per_page: 30,
			prev_page_url: null,
			to: 1,
			total: 0,
		},
		loading: false,
		errors: {},
	},
	searchResult: {
		products: {
			current_page: 1,
			data: [] as Auction_BiddingType[],
			first_page_url: '',
			from: 1,
			last_page: 1,
			last_page_url: '',
			links: [
				{
					url: null,
					label: '&laquo; Previous',
					active: false,
				},
				{
					url: '',
					label: '1',
					active: true,
				},
				{
					url: null,
					label: 'Next &raquo;',
					active: false,
				},
			],
			next_page_url: null,
			path: '',
			per_page: 30,
			prev_page_url: null,
			to: 1,
			total: 0,
		},
		loading: false,
		errors: {},
	},
	singleProduct: {
		product: {
			id: '',
			slug: '',
			name: '',
			condition: '',
			description: '',
			number_of_items: '',
			brand_name: '',
			material: '',
			colour: '',
			rule: '',
			start_price: '',
			reserve_price: '',
			estimated_value: '',
			bid_increment: '',
			start_time: '',
			end_time: '',
			status: '',
			product_id: null,
			category_id: '',
			created_at: '',
			updated_at: '',
			images: [] as { name: string; url: string }[],
			highest_bid: '',
			product: null,
			category: { id: '', name: '' },
			media: [],
		},
		loading: true,
		errors: {},
	},
	makeBid: {
		loading: false,
		errors: {
			auto_bid: [],
			current_bid: [],
			bid_increment_amount: [],
			maximum_bid_amount: [],
		},
		closeBidSuccessPopup: false,
	},
	bidHistory: {
		loading: false,
		filter: '',
		data: {
			current_page: 1,
			data: [],
			first_page_url: '',
			from: 1,
			last_page: 1,
			last_page_url: '',
			links: [
				{
					url: null,
					label: '&laquo; Previous',
					active: false,
				},
				{
					url: '',
					label: '1',
					active: true,
				},
				{
					url: null,
					label: 'Next &raquo;',
					active: false,
				},
			],
			next_page_url: null,
			path: '',
			per_page: 30,
			prev_page_url: null,
			to: 1,
			total: 0,
		},
		errors: {},
	},
	AutoBidIncrement: {
		loading: false,
		errors: {},
	},
	createAuction: {
		name: '',
		category: '',
		condition: '',
		estimated_value: '',
		number_of_items: '',
		brand: '',
		description: '',
		product: '',
		material: '',
		storefront: '',
		colour: '',
		reserve_price: '',
		start_time: '',
		start_price: '',
		end_time: '',
		images: [],
	},
	creatingAuction: {
		loading: false,
		switchToOverview: false,
	},
	businessListAuction: {
		products: {
			current_page: 1,
			data: [],
			first_page_url: '',
			from: 1,
			last_page: 1,
			last_page_url: '',
			links: [
				{
					url: null,
					label: '&laquo; Previous',
					active: false,
				},
				{
					url: '',
					label: '1',
					active: true,
				},
				{
					url: null,
					label: 'Next &raquo;',
					active: false,
				},
			],
			next_page_url: null,
			path: '',
			per_page: 0,
			prev_page_url: null,
			to: 0,
			total: 0,
		},
		loading: false,
		errors: {},
		Filters: {
			data: [],
			loading: false,
		},
		DeleteAuction: {
			deleteSuccessful: false,
			loading: false,
		},
	},

	allAuctionCatergory: {},
	addBiddingProductImage: {
		loading: false,
		isSuccessful: false,
	},
	deleteProductImage: {
		loading: false,
		isSuccessful: false,
	},
	updateAuction: {
		loading: false,
		isSuccessful: false,
	},
};

const Bidding_ProductSlice = createSlice({
	name: 'bidding',
	initialState,
	reducers: {
		initiateGetProducts: (store) => {
			store.allProducts.loading = true;
		},
		getProductsSuccessful: (store, action) => {
			store.allProducts.loading = false;
			store.allProducts.products = action.payload;
		},
		getProductsFailed: (store) => {
			store.allProducts.loading = false;
		},
		initiateSearchResult: (store) => {
			store.searchResult.loading = true;
		},
		searchResultSuccessful: (store, action) => {
			store.searchResult.loading = false;
			store.searchResult.products = action.payload;
		},
		searchResultFailed: (store) => {
			store.searchResult.loading = false;
		},

		initiateGetSingleProduct: (store) => {
			store.singleProduct.errors = {};
			store.singleProduct.loading = true;
		},
		getSingleProductSuccessful: (store, action) => {
			store.singleProduct.loading = false;
			store.singleProduct.product = action.payload.auction;
		},
		getSingleProductFailed: (store) => {
			store.singleProduct.loading = false;
		},

		initiateMakeBid: (store) => {
			store.makeBid.errors = initialState.makeBid.errors;
			store.makeBid.loading = true;
			store.makeBid.closeBidSuccessPopup = false;
		},
		makeBidSuccessful: (store) => {
			store.makeBid.loading = false;
			store.makeBid.closeBidSuccessPopup = true;
		},
		makeBidFailed: (store, action) => {
			store.makeBid.loading = false;
			store.makeBid.errors = action.payload.errors;
		},
		ResetBidPopUp: (store) => {
			store.makeBid.closeBidSuccessPopup = false;
		},
		initiateGetBidHistory: (store) => {
			store.bidHistory.errors = {};
			store.bidHistory.loading = true;
		},
		getBidHistorySuccessful: (store, action) => {
			store.bidHistory.loading = false;
			store.bidHistory.data = action.payload;
		},
		getBidHistoryFailed: (store, action) => {
			store.bidHistory.loading = false;
			store.bidHistory.errors = action.payload.errors;
		},
		initiateBidIncrement: (store) => {
			store.AutoBidIncrement.errors = {};
			store.AutoBidIncrement.loading = true;
		},
		bidIncrementSuccessful: (store) => {
			store.AutoBidIncrement.loading = false;
		},
		bidIncrementFailed: (store, action) => {
			store.AutoBidIncrement.loading = false;
			store.AutoBidIncrement.errors = action.payload.errors;
		},
		emptySingleProductData: (store) => {
			store.singleProduct.product = initialState.singleProduct.product;
		},
		storeCreateNewAuctionInfo: (store, action) => {
			store.createAuction = { ...store.createAuction, ...action.payload };
		},
		initiateCreateAuction: (store) => {
			store.creatingAuction.loading = true;
		},
		createAuctionFailed: (store) => {
			store.creatingAuction.loading = false;
		},
		createAuctionSuccessful: (store) => {
			store.creatingAuction.switchToOverview = true;
			store.creatingAuction.loading = false;
			store.createAuction = initialState.createAuction;
		},
		resetAuctionSwitchToOverview: (store) => {
			store.creatingAuction.switchToOverview = false;
			store.createAuction = initialState.createAuction;
		},
		setHistoryBidFilter: (state, action) => {
			state.bidHistory.filter = action.payload;
		},
		initiateGetBusinessAuction: (store) => {
			store.businessListAuction.errors = {};
			store.businessListAuction.loading = true;
		},
		getBusinessAuctionSuccessful: (store, action) => {
			store.businessListAuction.loading = false;
			store.businessListAuction.products = action.payload;
		},
		getBusinessAuctionFailed: (store, action) => {
			store.businessListAuction.loading = false;
			store.businessListAuction.errors = action.payload.errors;
		},
		initiateAuctionFilters: (store) => {
			store.businessListAuction.Filters.loading = true;
		},
		getAuctionFiltersSuccessful: (store, action) => {
			store.businessListAuction.Filters.loading = false;
			store.businessListAuction.Filters.data = action.payload;
		},

		getAuctionFiltersFailed: (store) => {
			store.businessListAuction.Filters.loading = false;
		},
		initiateBusinessAuctionDelete: (store) => {
			store.businessListAuction.DeleteAuction.loading = true;
		},
		BusinessAuctionDeleteSuccessful: (store, action) => {
			store.businessListAuction.DeleteAuction.loading = false;
			store.businessListAuction.DeleteAuction.deleteSuccessful = true;
			store.businessListAuction.products.data =
				store.businessListAuction.products.data.filter(
					(item: Auction_BiddingType) =>
						item.slug !== action.payload.removed_slug
				);
		},
		initiateAddProductImage: (store) => {
			store.addBiddingProductImage.loading = true;
		},
		AddProductImageSuccessful: (store, action) => {
			store.addBiddingProductImage.loading = false;
			store.addBiddingProductImage.isSuccessful = true;
		},
		AddProductImageFailed: (store) => {
			store.addBiddingProductImage.loading = false;
		},
		resetIsAddProductImageSuccessful: (store) => {
			store.addBiddingProductImage.isSuccessful = false;
		},
		resetIsDeleteImageSuccessful: (store) => {
			store.deleteProductImage.isSuccessful = false;
		},
		initiateDeleteProductImage: (store) => {
			store.deleteProductImage.loading = true;
		},
		DeleteProductImageSuccessful: (store, action) => {
			store.deleteProductImage.loading = false;
			store.deleteProductImage.isSuccessful = true;
		},
		DeleteProductImageFailed: (store) => {
			store.deleteProductImage.loading = false;
		},
		initiateUpdateAuction: (store) => {
			store.updateAuction.loading = true;
		},
		updateAuctionSuccessful: (store, action) => {
			store.updateAuction.loading = false;
			store.updateAuction.isSuccessful = true;
			const auctionIndex = store.businessListAuction.products.data.findIndex(
				(item: Auction_BiddingType) => item.id === action.payload.data.id
			);
			if (auctionIndex === -1) return;
			(store.businessListAuction.products.data[
				auctionIndex
			] as Auction_BiddingType) = action.payload.data;
		},
		updateAuctionFailed: (store) => {
			store.updateAuction.loading = false;
		},
		resetUpdateAuctionSuccessful: (store) => {
			store.updateAuction.isSuccessful = false;
		},
	},
});

export const BiddingProductReducer = Bidding_ProductSlice.reducer;
export const {
	initiateGetProducts,
	getProductsSuccessful,
	getProductsFailed,
	emptySingleProductData,
	getSingleProductFailed,
	getSingleProductSuccessful,
	initiateGetSingleProduct,
	initiateMakeBid,
	makeBidSuccessful,
	makeBidFailed,
	ResetBidPopUp,
	getBidHistoryFailed,
	getBidHistorySuccessful,
	initiateGetBidHistory,
	initiateBidIncrement,
	bidIncrementFailed,
	bidIncrementSuccessful,
	storeCreateNewAuctionInfo,
	createAuctionFailed,
	createAuctionSuccessful,
	initiateCreateAuction,
	setHistoryBidFilter,
	resetAuctionSwitchToOverview,
	initiateGetBusinessAuction,
	getBusinessAuctionFailed,
	getBusinessAuctionSuccessful,
	initiateAuctionFilters,
	getAuctionFiltersFailed,
	getAuctionFiltersSuccessful,
	BusinessAuctionDeleteSuccessful,
	initiateBusinessAuctionDelete,
	AddProductImageFailed,
	AddProductImageSuccessful,
	initiateAddProductImage,
	DeleteProductImageFailed,
	DeleteProductImageSuccessful,
	initiateDeleteProductImage,
	resetIsDeleteImageSuccessful,
	initiateUpdateAuction,
	updateAuctionFailed,
	updateAuctionSuccessful,
	resetUpdateAuctionSuccessful,
	resetIsAddProductImageSuccessful,
	initiateSearchResult,
	searchResultFailed,
	searchResultSuccessful,
} = Bidding_ProductSlice.actions;

export const Bidding_GetProducts = (params: {
	page?: string | number;
	category?: string;
	per_page?: number;
	condition?: string;
	search?: string;
	max_price?: string | number;
	min_price?: string | number;
	closing_date?: string;
}) => {
	return FetchAuctionWithQueryParams({
		base_url: appService,
		params,
		subUrl: `api/auctions`,
		onStart: initiateGetProducts.type,
		onSuccess: getProductsSuccessful.type,
		onError: getProductsFailed.type,
	});
};
export const BiddingSearchAction = (params: {
	page?: string | number;
	category?: string;
	per_page?: number;
	condition?: string;
	search?: string;
	max_price?: string | number;
	min_price?: string | number;
	closing_date?: string;
}) => {
	return FetchAuctionWithQueryParams({
		base_url: appService,
		params,
		subUrl: `api/auctions`,
		onStart: initiateSearchResult.type,
		onSuccess: searchResultSuccessful.type,
		onError: searchResultFailed.type,
	});
};

interface QueryParams {
	[key: string]: string | number | undefined;
}

interface FetchWithQueryParamsConfig {
	base_url: any;
	subUrl: string;
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	params?: QueryParams;
	onStart?: string;
	onSuccess?: string;
	onError?: string;
}

export const FetchAuctionWithQueryParams = ({
	base_url = appService,
	subUrl = 'api/auctions',
	method = 'GET',
	params = {},
	onStart,
	onSuccess,
	onError,
}: FetchWithQueryParamsConfig) => {
	return (dispatch: AppDispatch) => {
		const filteredParams: Record<string, string | number> = {};
		for (const key in params) {
			if (params[key] !== undefined && params[key] !== '') {
				filteredParams[key] = params[key]!;
			}
		}

		const queryString = generateQueryString(filteredParams);
		const url = queryString ? `${subUrl}?${queryString}` : subUrl;

		dispatch(
			apiCallBegan({
				base_url,
				subUrl: url,
				method,
				headers: { 'Content-Type': 'application/json' },
				onStart,
				onSuccess,
				onError,
			})
		);
	};
};

export const Bidding_GetSingleProduct =
	(slug: string) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appService,
				subUrl: `api/auctions/${slug}`,
				method: 'GET',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateGetSingleProduct.type,
				onSuccess: getSingleProductSuccessful.type,
				onError: getSingleProductFailed.type,
			})
		);
	};
export const Bidding_ResetProductDetailPage = () => (dispatch: AppDispatch) => {
	dispatch({ type: emptySingleProductData.type });
};
export const MakeBid =
	(param: {
		slug: string;
		current_bid: number | string;
		auto_bid?: number;
		maximum_bid_amount?: number | string;
		bid_increment_amount?: number | string;
	}) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appUserService(),
				subUrl: `auction-bids/place-bid/${param.slug}`,
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateMakeBid.type,
				onSuccess: makeBidSuccessful.type,
				onError: makeBidFailed.type,
				values: param,
			})
		);
	};

export const GetBidHistory =
	({
		search,
		per_page = 100,
		page,
	}: {
		search?: string;
		per_page?: number;
		page?: number | string;
	}) =>
	(dispatch: AppDispatch) => {
		const queryParams: Record<string, string | number> = { per_page };

		if (search) queryParams.search = search;
		if (page) queryParams.search = page;

		const queryString = new URLSearchParams(
			Object.entries(queryParams).reduce((acc, [key, value]) => {
				acc[key] = value.toString();
				return acc;
			}, {} as Record<string, string>)
		).toString();

		dispatch(
			apiCallBegan({
				base_url: appUserService(),
				subUrl: `auctions/buyer-history/list-auctions?${queryString}`,
				method: 'GET',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateGetBidHistory.type,
				onSuccess: getBidHistorySuccessful.type,
				onError: getBidHistoryFailed.type,
			})
		);
	};

export const AutoIncrementBid =
	(params: {
		bid_increment_amount: number;
		maximum_bid_amount: number;
		slug: string;
		auto_bid: boolean;
	}) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appService,
				subUrl: `api/auction-bids/${params.slug}`,
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateBidIncrement.type,
				onSuccess: bidIncrementSuccessful.type,
				onError: bidIncrementFailed.type,
				values: params,
			})
		);
	};

export const NewBidInfo =
	(data: CreateNewBidType) => (dispatch: AppDispatch) => {
		dispatch({ type: storeCreateNewAuctionInfo.type, payload: data });
	};

export const CreateAuction = (params: FormData) => (dispatch: AppDispatch) => {
	dispatch(
		apiCallBegan({
			base_url: appBusinessService,
			subUrl: `auctions`,
			method: 'POST',
			headers: { 'Content-Type': 'multipart/form-data' },
			onStart: initiateCreateAuction.type,
			onSuccess: createAuctionSuccessful.type,
			onError: createAuctionFailed.type,
			values: params,
		})
	);
};

export const FilterBidHistory = (filter: string) => (dispatch: AppDispatch) => {
	dispatch({
		type: setHistoryBidFilter.type,
		payload: filter,
	});
};

export const ListBusinessAuction =
	({ per_page = 30, page }: { per_page?: number; page?: number | string }) =>
	(dispatch: AppDispatch) => {
		const queryParams: Record<string, string | number> = {};

		if (page) queryParams.page = page;
		if (per_page) queryParams.per_page = per_page;

		const queryString = new URLSearchParams(
			Object.entries(queryParams).reduce((acc, [key, value]) => {
				acc[key] = value.toString();
				return acc;
			}, {} as Record<string, string>)
		).toString();

		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `auctions?${queryString}`,
				method: 'GET',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateGetBusinessAuction.type,
				onSuccess: getBusinessAuctionSuccessful.type,
				onError: getBusinessAuctionFailed.type,
			})
		);
	};

export const ListBusinessAuctionWithFilters =
	({
		per_page = 30,
		filterParams,
	}: {
		per_page?: number;
		filterParams?: string;
	}) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `auctions?per_page=${per_page}&${filterParams}`,
				method: 'GET',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateGetBusinessAuction.type,
				onSuccess: getBusinessAuctionSuccessful.type,
				onError: getBusinessAuctionFailed.type,
			})
		);
	};

export const getAuctionFilters =
	(per_page = 30) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appService,
				subUrl: `api/auctions/get-filters?per_page=${per_page}`,
				method: 'GET',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateAuctionFilters.type,
				onSuccess: getAuctionFiltersSuccessful.type,
				onError: getAuctionFiltersFailed.type,
			})
		);
	};

export const BusinessDeleteAuction =
	(slug: string) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `auctions/${slug}`,
				method: 'DELETE',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateBusinessAuctionDelete.type,
				onSuccess: BusinessAuctionDeleteSuccessful.type,
			})
		);
	};

export const RemoveProductImages =
	({
		productSlug,
		imageSlug,
	}: {
		per_page?: number;
		imageSlug: string | number;
		productSlug: string;
	}) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `auctions/remove-image/${productSlug}`,
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateDeleteProductImage.type,
				onSuccess: DeleteProductImageSuccessful.type,
				onError: DeleteProductImageFailed.type,
				values: { id: imageSlug },
			})
		);
	};

export const AddProductImages =
	({
		productSlug,
		form,
	}: {
		per_page?: number;
		form: FormData;
		productSlug: string | undefined;
	}) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `auctions/add-image/${productSlug}`,
				method: 'POST',
				headers: { 'Content-Type': 'multipart/form-data' },
				onStart: initiateAddProductImage.type,
				onSuccess: AddProductImageSuccessful.type,
				onError: AddProductImageFailed.type,
				values: form,
			})
		);
	};
export const UpdateAuction =
	({ auctionSlug, form }: { form: any; auctionSlug: string | undefined }) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `auctions/${auctionSlug}`,
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateUpdateAuction.type,
				onSuccess: updateAuctionSuccessful.type,
				onError: updateAuctionFailed.type,
				values: form,
			})
		);
	};
