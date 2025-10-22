import { createSlice } from '@reduxjs/toolkit';
import { apiCallBegan } from '../../api';
import { appAdminService } from '@/services/axios';
import { AppDispatch } from '../../configureStore';
import generateQueryString from '@/utils/stringifyQueryParams';
import { VatType } from '@/interfaces/Vat';

const initialState = {
	vats: {
		data: {
			current_page: 1,
			data: [] as VatType[],
			first_page_url: '',
			from: 1,
			last_page: 1,
			last_page_url: '',
			links: [],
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
	updateVat: {
		data: {} as VatType,
		loading: false,
		redirect: false,
		errors: {},
	},
	deleteVat: {
		loading: false,
		redirect: false,
	},
	createVat: {
		data: {} as VatType,
		loading: false,
		redirect: false,
		errors: {},
	},
	listVatActions: {
		loading: false,
		data: [],
	},
};

const Vat_Slice = createSlice({
	name: 'adminVat',
	initialState,
	reducers: {
		initiateAllVats: (store) => {
			store.vats.loading = true;
		},
		allVatsSuccessful: (store, action) => {
			store.vats.loading = false;
			store.vats.data = action.payload;
		},
		allVatsFailed: (store) => {
			store.vats.loading = false;
		},

		initiateUpdateVat: (store) => {
			store.updateVat.loading = true;
			store.updateVat.errors = {};
		},
		updateVatsuccessful: (store, action) => {
			store.updateVat.loading = false;
			const index = store.vats.data.data.findIndex(
				(v) => v.id.toString() === action.payload.data.id.toString()
			);
			if (index === -1) return;

			store.vats.data.data[index] = action.payload.data;
			store.updateVat.redirect = true;
		},
		updateVatFailed: (store, action) => {
			store.updateVat.loading = false;
			store.updateVat.errors = action.payload || {};
		},
		redirectUpdateVatState: (store) => {
			store.updateVat.redirect = false;
		},

		initiateDeleteVat: (store) => {
			store.deleteVat.loading = true;
		},
		deleteVatSuccessful: (store, action) => {
			const actionTyped = action as {
				payload: any;
				meta: { slug: string | number };
				type: string;
			};
			store.deleteVat.loading = false;
			store.deleteVat.redirect = true;

			if (actionTyped.meta?.slug) {
				const result = store.vats.data.data.filter(
					(v) => v.slug !== actionTyped.meta.slug
				);
				store.vats.data.data = result;
			}
		},
		deleteVatFailed: (store) => {
			store.deleteVat.loading = false;
		},
		initiateListVatActions: (store) => {
			store.listVatActions.loading = true;
		},
		listVatActionsSuccessful: (store) => {
			store.listVatActions.loading = false;
		},
		listVatActionsFailed: (store) => {
			store.listVatActions.loading = false;
		},
		resetDeleteVatRedirectState: (store) => {
			store.deleteVat.redirect = false;
		},

		initiateCreateVat: (store) => {
			store.createVat.loading = true;
			store.createVat.errors = {};
		},
		createVatSuccessful: (store, action) => {
			store.createVat.loading = false;
			store.createVat.redirect = true;
			store.vats.data.data = [...store.vats.data.data, action.payload.data];
		},
		createVatFailed: (store, action) => {
			store.createVat.loading = false;
			store.createVat.errors = action.payload || {};
		},
		redirectCreateVatState: (store) => {
			store.createVat.redirect = false;
		},
	},
});

export const VatReducer = Vat_Slice.reducer;

export const {
	initiateAllVats,
	allVatsSuccessful,
	allVatsFailed,
	initiateUpdateVat,
	updateVatsuccessful,
	updateVatFailed,
	redirectUpdateVatState,
	initiateDeleteVat,
	deleteVatSuccessful,
	deleteVatFailed,
	resetDeleteVatRedirectState,
	initiateCreateVat,
	createVatSuccessful,
	createVatFailed,
	redirectCreateVatState,
	initiateListVatActions,
	listVatActionsFailed,
	listVatActionsSuccessful,
} = Vat_Slice.actions;

// GET all vats
export const GetAllVats =
	({
		per_page = 30,
		page,
		search,
	}: {
		per_page?: number;
		page?: string | number;
		search?: string;
	}) =>
	(dispatch: AppDispatch) => {
		const queryParams: Record<string, string | number> = { per_page };
		if (page) queryParams.page = page;
		if (search) queryParams.search = search;
		const queryString = generateQueryString(queryParams);
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `vats?${queryString}`,
				method: 'GET',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateAllVats.type,
				onSuccess: allVatsSuccessful.type,
				onError: allVatsFailed.type,
			})
		);
	};
export const GetAllVatAction = () => (dispatch: AppDispatch) => {
	dispatch(
		apiCallBegan({
			base_url: appAdminService,
			subUrl: `product-vats/list-Vat-action`,
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
			onStart: initiateListVatActions.type,
			onSuccess: listVatActionsSuccessful.type,
			onError: listVatActionsFailed.type,
		})
	);
};

// UPDATE Vat
export const UpdateVatAction =
	(slug: string, updatedData: Partial<VatType>) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `vats/${slug}`,
				method: 'PUT',
				values: updatedData,
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateUpdateVat.type,
				onSuccess: updateVatsuccessful.type,
				onError: updateVatFailed.type,
			})
		);
	};

// DELETE Vat
export const DeleteVat = (slug: string) => (dispatch: AppDispatch) => {
	dispatch(
		apiCallBegan({
			base_url: appAdminService,
			subUrl: `vats/${slug}`,
			method: 'DELETE',
			headers: { 'Content-Type': 'application/json' },
			onStart: initiateDeleteVat.type,
			onSuccess: deleteVatSuccessful.type,
			onError: deleteVatFailed.type,
			meta: { slug },
		})
	);
};

// CREATE Vat
export const CreateVatAction =
	(
		newVatData: Omit<
			Partial<VatType>,
			'id' | 'slug' | 'created_at' | 'updated_at'
		>
	) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `vats`,
				method: 'POST',
				values: newVatData,
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateCreateVat.type,
				onSuccess: createVatSuccessful.type,
				onError: createVatFailed.type,
			})
		);
	};
