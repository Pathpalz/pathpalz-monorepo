import { appService, appUserService } from '@/services/axios';
import { createSlice } from '@reduxjs/toolkit';
import { apiCallBegan } from '../api';
import { AppDispatch } from '../configureStore';

import { ShippingOption } from '@/interfaces/delivery';
import { ShippingAddress } from '@/interfaces/shipping';
import { personalInfo } from '@/interfaces/user';

const initialState = {
	shippingOptions: {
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

		loading: false,
	},
	shippingAddresses: {
		data: {
			current_page: 1,
			data: [] as ShippingAddress[],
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
	},

	guestInfo: {
		first_name: '',
		last_name: '',
		email: '',
		country: '',
		house_number: '',
		phone_number: '',
		postcode: '',
		city: '',
	},
	selectedShippingAddress: {} as ShippingAddress,
	selectedShippingMethod: {
		price: '',
		name: '',
		estimated_delivery: '',
		slug: '',
		status: '',
		currency: '',
	},
	newShippingAddress: {
		loading: false,
		redirect: false,
	},
	addNewShippingAddress: {
		loading: false,
		redirect: false,
	},
	updateShippingAddress: {
		loading: false,
		success: false,
		error: null,
		closeModal: false,
	},
	deleteShippingAddress: {
		loading: false,
		success: false,
		error: null,
		closeModal: false,
	},
	setDefaultShippingAddress: {
		loading: false,
		success: false,
		error: null,
		closeModal: false,
	},
};
const Shipping_Slice = createSlice({
	name: 'shipping',
	initialState,
	reducers: {
		storeGuestInfo: (store, action) => {
			store.guestInfo = action.payload;
		},
		initiateShippingOptions: (store) => {
			store.shippingOptions.loading = true;
		},
		loadShippingOptionsSuccessful: (store, action) => {
			store.shippingOptions.data = action.payload;
			store.shippingOptions.loading = false;
		},
		loadShippingOptionsFailed: (store) => {
			store.shippingOptions.loading = false;
		},
		initiateShippingAddresses: (store) => {
			store.shippingAddresses.loading = true;
		},
		loadShippingAddressesSuccessful: (store, action) => {
			store.shippingAddresses.data = action.payload;
			store.shippingAddresses.loading = false;
			if (action.payload?.data.length === 0) return;
			const selectedShipping = action.payload.data.find(
				(v: ShippingAddress) => v.is_default == true
			);
      console.log(selectedShipping,"selectedShipping")
			if (selectedShipping && selectedShipping !== undefined){ 
        console.log("assigned")
				store.selectedShippingAddress = selectedShipping;
      
      }
		},
		selectShipping: (store, action) => {
			store.selectedShippingMethod = action.payload;
		},
		loadShippingAddressesFailed: (store) => {
			store.shippingAddresses.loading = false;
		},
		selectedShippingAddress: (store, action) => {
			const addressIndex = store.shippingAddresses.data?.data.findIndex(
				(v, index) => {
					return index === Number(action.payload);
				}
			);
			if (addressIndex !== -1) {
				store.selectedShippingAddress =
					store.shippingAddresses.data?.data[addressIndex];
			}
		},
		guestSelectShippingAddress: (store, action) => {
			store.selectedShippingAddress = action.payload;
		},
		initiateCreateNewShippingAddress: (store) => {
			store.newShippingAddress.loading = true;
			store.newShippingAddress.redirect = false;
		},
		createNewShippingAddressSuccessful: (store, action) => {
			store.newShippingAddress.loading = false;
			store.newShippingAddress.redirect = true;
			store.shippingAddresses.data.data = [
				...store.shippingAddresses.data.data,
				action.payload.data,
			];
		},
		createNewShippingAddressFailed: (store) => {
			store.newShippingAddress.loading = false;
		},
		initiateAddNewShippingAddress: (store) => {
			store.addNewShippingAddress.loading = true;
			store.addNewShippingAddress.redirect = false;
		},
		AddNewShippingAddressSuccessful: (store) => {
			store.addNewShippingAddress.loading = false;

			store.addNewShippingAddress.redirect = true;
		},
		AddNewShippingAddressFailed: (store) => {
			store.addNewShippingAddress.loading = false;
		},
		resetShippingAddressRedirect: (store) => {
			store.newShippingAddress.redirect = false;
		},
		clearShppingMethod: (store) => {
			store.selectedShippingMethod = {
				price: '',
				name: '',
				estimated_delivery: '',
				slug: '',
				status: '',
				currency: '',
			};
		},
		clearSelectedShippingAddress: (store) => {
			store.selectedShippingAddress = initialState.selectedShippingAddress;
		},
		updateShippingAddressInitiated: (store) => {
			store.updateShippingAddress.loading = true;
		},
		updateShippingAddressSuccessful: (store, action) => {
			store.updateShippingAddress.loading = false;
			store.updateShippingAddress.closeModal = true;
			const addressIndex = store.shippingAddresses.data?.data.findIndex((v) => {
				return v.id === Number(action.payload.data.id);
			});
			if (addressIndex !== -1) {
				store.shippingAddresses.data.data[addressIndex] = action.payload.data;
			}
		},
		updateShippingAddressFailed: (store) => {
			store.updateShippingAddress.loading = false;
		},

		deleteShippingAddressInitiated: (store) => {
			store.deleteShippingAddress.loading = true;
		},
		deleteShippingAddressSuccessful: (store, action) => {
			const typedAction = action as { meta: any; payload: any; type: string };
			const addresses = store.shippingAddresses.data?.data.filter((v) => {
				return v.slug !== typedAction.meta.slug;
			});
			store.shippingAddresses.data.data = addresses;
			store.deleteShippingAddress.loading = false;
			store.deleteShippingAddress.closeModal = true;
		},
		deleteShippingAddressFailed: (store) => {
			store.deleteShippingAddress.loading = false;
		},

		setDefaultShippingAddressInitiated: (store) => {
			store.setDefaultShippingAddress.loading = true;
		},
		setDefaultShippingAddressSuccessful: (store, action) => {
			store.setDefaultShippingAddress.loading = false;
			const addressIndex = store.shippingAddresses.data?.data.findIndex((v) => {
				return v.id === action.payload.data.id;
			});
			store.shippingAddresses.data.data =
				store.shippingAddresses.data?.data.map((v) => ({
					...v,
					is_default: false,
				}));
			if (addressIndex !== -1) {
				store.shippingAddresses.data.data[addressIndex] = action.payload.data;
			}
		},
		setDefaultShippingAddressFailed: (store) => {
			store.setDefaultShippingAddress.loading = false;
		},
		resetUpdateAddress: (store) => {
			store.updateShippingAddress.closeModal = false;
			store.deleteShippingAddress.closeModal = false;
		},
	},
});

export const ShippingReducer = Shipping_Slice.reducer;
export const {
	storeGuestInfo,
	loadShippingOptionsFailed,
	loadShippingOptionsSuccessful,
	initiateShippingOptions,
	selectedShippingAddress,
	initiateCreateNewShippingAddress,
	createNewShippingAddressFailed,
	createNewShippingAddressSuccessful,
	resetShippingAddressRedirect,
	initiateShippingAddresses,
	loadShippingAddressesFailed,
	loadShippingAddressesSuccessful,
	initiateAddNewShippingAddress,
	AddNewShippingAddressFailed,
	AddNewShippingAddressSuccessful,
	selectShipping,
	guestSelectShippingAddress,
	clearShppingMethod,
	clearSelectedShippingAddress,
	updateShippingAddressInitiated,
	updateShippingAddressSuccessful,
	updateShippingAddressFailed,
	deleteShippingAddressInitiated,
	deleteShippingAddressSuccessful,
	deleteShippingAddressFailed,
	setDefaultShippingAddressInitiated,
	setDefaultShippingAddressSuccessful,
	setDefaultShippingAddressFailed,
	resetUpdateAddress,
} = Shipping_Slice.actions;

export const LoadUserShippingAddresses = () => (dispatch: AppDispatch) => {
	dispatch(
		apiCallBegan({
			base_url: appUserService(),
			subUrl: `shipping-address`,
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
			onStart: initiateShippingAddresses.type,
			onSuccess: loadShippingAddressesSuccessful.type,
			onError: loadShippingAddressesFailed.type,
		})
	);
};

export const AddNewShippingAddress =
	({ item }: { item: personalInfo; slug: string }) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appUserService(),
				subUrl: `shipping-address`,
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateAddNewShippingAddress.type,
				onSuccess: AddNewShippingAddressSuccessful.type,
				onError: AddNewShippingAddressFailed.type,
				values: item,
			})
		);
	};

export const CreateNewShippingAddress =
	(item: ShippingAddress) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appService,
				subUrl: `api/users/shipping-address`,
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateCreateNewShippingAddress.type,
				onSuccess: createNewShippingAddressSuccessful.type,
				onError: createNewShippingAddressFailed.type,
				values: item,
			})
		);
	};

export const StoreGuestData =
	(data: personalInfo) => (dispatch: AppDispatch) => {
		dispatch({ type: storeGuestInfo.type, payload: data });
	};
export const SelectShipping =
	(data: ShippingOption) => (dispatch: AppDispatch) => {
		dispatch({ type: selectShipping.type, payload: data });
	};

export const LoadShippingOptions = () => (dispatch: AppDispatch) => {
	dispatch(
		apiCallBegan({
			base_url: appService,
			subUrl: `api/shipping-options`,
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
			onStart: initiateShippingOptions.type,
			onSuccess: loadShippingOptionsSuccessful.type,
			onError: loadShippingOptionsFailed.type,
		})
	);
};
export const UpdateShippingAddress =
	(item: ShippingAddress, slug: string) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appUserService(),
				subUrl: `shipping-address/${slug}`,
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				onStart: updateShippingAddressInitiated.type,
				onSuccess: updateShippingAddressSuccessful.type,
				onError: updateShippingAddressFailed.type,
				values: item,
			})
		);
	};

export const DeleteShippingAddress =
	(slug: string) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appUserService(),
				subUrl: `shipping-address/${slug}`,
				method: 'DELETE',
				headers: { 'Content-Type': 'application/json' },
				onStart: deleteShippingAddressInitiated.type,
				onSuccess: deleteShippingAddressSuccessful.type,
				onError: deleteShippingAddressFailed.type,
				meta: { slug },
			})
		);
	};

export const SetDefaultShippingAddress =
	(slug: string) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appUserService(),
				subUrl: `shipping-address/set-as-default/${slug}`,
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				onStart: setDefaultShippingAddressInitiated.type,
				onSuccess: setDefaultShippingAddressSuccessful.type,
				onError: setDefaultShippingAddressFailed.type,
			})
		);
	};
