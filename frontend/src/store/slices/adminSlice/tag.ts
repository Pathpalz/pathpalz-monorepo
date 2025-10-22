import { createSlice } from '@reduxjs/toolkit';
import { apiCallBegan } from '../../api';
import { appAdminService } from '@/services/axios';
import { AppDispatch } from '../../configureStore';
import generateQueryString from '@/utils/stringifyQueryParams';
import { Tag } from '@/interfaces/tag';

const initialState = {
	tags: {
		data: {
			current_page: 1,
			data: [] as Tag[],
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
	updateTag: {
		data: {} as Tag,
		loading: false,
		redirect: false,
		errors: {},
	},
	deleteTag: {
		loading: false,
	},
	createTag: {
		data: {} as Tag,
		loading: false,
    redirect:false,
		errors: {},
	},
	listTagActions: {
		loading: false,
		data: [],
	},
};

const Tag_Slice = createSlice({
	name: 'adminTag',
	initialState,
	reducers: {
		initiateAllTags: (store) => {
			store.tags.loading = true;
		},
		allTagsSuccessful: (store, action) => {
			store.tags.loading = false;
			store.tags.data = action.payload;
		},
		allTagsFailed: (store) => {
			store.tags.loading = false;
		},

		initiateUpdateTag: (store) => {
			store.updateTag.loading = true;
			store.updateTag.errors = {};
		},
		updateTagSuccessful: (store, action) => {
			store.updateTag.loading = false;
			store.updateTag.data = action.payload.data;
			store.updateTag.redirect = true;
		},
		updateTagFailed: (store, action) => {
			store.updateTag.loading = false;
			store.updateTag.errors = action.payload || {};
		},
		redirectUpdateTagState: (store) => {
			store.updateTag.redirect= false;
		},

		initiateDeleteTag: (store) => {
			store.deleteTag.loading = true;
		},
		deleteTagSuccessful: (store) => {
			store.deleteTag.loading = false;
		},
		deleteTagFailed: (store) => {
			store.deleteTag.loading = false;
		},
		initiateListTagActions: (store) => {
			store.listTagActions.loading = true;
		},
		listTagActionsSuccessful: (store) => {
			store.listTagActions.loading = false;
		},
		listTagActionsFailed: (store) => {
			store.listTagActions.loading = false;
		},
		resetDeleteTagState: (store) => {
			store.deleteTag = initialState.deleteTag;
		},

		initiateCreateTag: (store) => {
			store.createTag.loading = true;
			store.createTag.errors = {};
		},
		createTagSuccessful: (store, action) => {
			store.createTag.loading = false;
			store.createTag.redirect = true;
			store.createTag.data = action.payload.data;
		},
		createTagFailed: (store, action) => {
			store.createTag.loading = false;
			store.createTag.errors = action.payload || {};
		},
		redirectCreateTagState: (store) => {
			store.createTag.redirect = false;
		},
	},
});

export const tagReducer = Tag_Slice.reducer;

export const {
	initiateAllTags,
	allTagsSuccessful,
	allTagsFailed,
	initiateUpdateTag,
	updateTagSuccessful,
	updateTagFailed,
	redirectUpdateTagState,
	initiateDeleteTag,
	deleteTagSuccessful,
	deleteTagFailed,
	resetDeleteTagState,
	initiateCreateTag,
	createTagSuccessful,
	createTagFailed,
	redirectCreateTagState,
	initiateListTagActions,
	listTagActionsFailed,
	listTagActionsSuccessful,
} = Tag_Slice.actions;

// GET all tags
export const GetAllTags =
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
				subUrl: `product-tags?${queryString}`,
				method: 'GET',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateAllTags.type,
				onSuccess: allTagsSuccessful.type,
				onError: allTagsFailed.type,
			})
		);
	};
export const GetAllTagActions = () => (dispatch: AppDispatch) => {
	dispatch(
		apiCallBegan({
			base_url: appAdminService,
			subUrl: `product-tags/list-tag-action`,
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
			onStart: initiateListTagActions.type,
			onSuccess: listTagActionsSuccessful.type,
			onError: listTagActionsFailed.type,
		})
	);
};

// UPDATE tag
export const UpdateProductTag =
	(slug: string, updatedData: Partial<Tag>) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `product-tags/${slug}`,
				method: 'PUT',
				values: updatedData,
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateUpdateTag.type,
				onSuccess: updateTagSuccessful.type,
				onError: updateTagFailed.type,
			})
		);
	};


// DELETE tag
export const DeleteProductTag = (slug: string) => (dispatch: AppDispatch) => {
	dispatch(
		apiCallBegan({
			base_url: appAdminService,
			subUrl: `product-tags/${slug}`,
			method: 'DELETE',
			headers: { 'Content-Type': 'application/json' },
			onStart: initiateDeleteTag.type,
			onSuccess: deleteTagSuccessful.type,
			onError: deleteTagFailed.type,
		})
	);
};

export const ResetDeleteProductTagState = () => (dispatch: AppDispatch) => {
	dispatch({ type: resetDeleteTagState.type });
};

// CREATE tag
export const CreateProductTag =
	(newTagData: Omit<Tag, 'id' | 'slug' | 'created_at' | 'updated_at'>) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `product-tags`,
				method: 'POST',
				values: newTagData,
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateCreateTag.type,
				onSuccess: createTagSuccessful.type,
				onError: createTagFailed.type,
			})
		);
	};