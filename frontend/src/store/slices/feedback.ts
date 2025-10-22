import { createSlice } from '@reduxjs/toolkit';
import { apiCallBegan } from '../api';
import { appAdminService, appBusinessService, appService } from '@/services/axios';
import { AppDispatch } from '../configureStore';
import { ScrollToPageTop } from '@/utils/scrollToTop';
import generateQueryString from '@/utils/stringifyQueryParams';
import { Feedback } from '@/interfaces/feedback';

const initialState = {
	allFeedbacks: {
		feedbacks: {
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
			to: 1,
			total: 0,
		},
		loading: false,
		errors: {},
	},
	singleReview: {
		review: {
			id: null,
			slug: '',
			title: '',
			message: '',
			rating: '',
			user_id: null,
			status: '',
			product_id: null,
			product: null,
		},
		loading: true,
		errors: {},
	},
	feedbackConversation: {
		data: {
			success: false,
			message: '',
			feedback: {
				id: 0,
				user: {
					id: '',
					name: '',
				},
				reference_code: null,
				severity: 'Low',
				status: 'pending',
				rating: '',
				description: '',
				images: null,
				created_at: '',
			},
			user_replies: [],
			admin_replies: [],
		},
		loading: false,
		error: {},
	},
	updateReview: {
		loading: true,
		errors: {},
	},
	contactUs: {
		loading: false,
		errors: {},
	},
	deleteReview: {
		errors: {},
		loading: true,
	},
	deleteFeedback: {
		id: '',
		errors: {},
		loading: true,
	},
	createFeedback: {
		errors: {},
		loading: false,
		clearInput: false,
	},
};
const FeedbackSlice = createSlice({
	name: 'userFeedback',
	initialState,
	reducers: {
		initiateGetfeedbacks: (store) => {
			store.allFeedbacks.loading = true;
		},
		getfeedbacksSuccessful: (store, action) => {
			store.allFeedbacks.loading = false;
			store.allFeedbacks.feedbacks = action.payload.data;
		},
		getfeedbacksFailed: (store) => {
			store.allFeedbacks.loading = false;
		},
		initiateGetfeedbacksConversation: (store) => {
			store.feedbackConversation.loading = true;
		},
		getfeedbacksConversationSuccessful: (store, action) => {
			store.feedbackConversation.loading = false;
			store.feedbackConversation = action.payload.data;
		},
		getfeedbacksConversationFailed: (store) => {
			store.feedbackConversation.loading = false;
		},
		initiateGetSingleReview: (store) => {
			store.singleReview.errors = {};
		},
		getSinglefeedbacksuccessful: (store, action) => {
			store.singleReview.loading = false;
			store.singleReview.review = action.payload;
		},
		getSingleReviewFailed: (store) => {
			store.singleReview.loading = false;
		},
		emptysingleReviewData: (store) => {
			store.singleReview.review = initialState.singleReview.review;
		},
		initiateUpdateReview: (store) => {
			store.updateReview.loading = true;
		},
		updatefeedbacksuccessful: (store) => {
			store.updateReview.loading = true;
		},
		updateReviewFailed: (store, action) => {
			store.updateReview.loading = false;
			store.updateReview.errors = action.payload;
		},
		initiateDeleteReview: (store) => {
			store.deleteReview.loading = true;
		},
		deletefeedbacksuccessful: (store) => {
			store.deleteReview.loading = false;
		},
		deleteReviewFailed: (store) => {
			store.deleteReview.loading = false;
		},
		initiateDeleteFeedback: (store) => {
			store.deleteFeedback.loading = true;
		},
		deleteFeedbackSuccessful: (store) => {
			store.deleteFeedback.loading = false;
			store.allFeedbacks.feedbacks.data =
				store.allFeedbacks.feedbacks.data.filter(
					(feedback: Feedback) =>
						feedback.id.toString() !== store.deleteFeedback.id.toString()
				);
		},
		deleteFeedbackFailed: (store) => {
			store.deleteFeedback.loading = false;
		},
		deleteFeedbackId: (store, action) => {
			store.deleteFeedback.id = action.payload;
		},
		initiateCreateFeedback: (store) => {
			store.createFeedback.loading = true;
		},
		createFeedbackSuccessful: (store) => {
			store.createFeedback.loading = false;
			store.createFeedback.clearInput = true;
		},
		createFeedbackFailed: (store, action) => {
			store.createFeedback.loading = false;
			store.createFeedback.errors = action.payload;
		},
		initiateContactUs: (store) => {
			store.contactUs.loading = true;
		},
		contactUsSuccessful: (store) => {
			store.contactUs.loading = false;
		},
		contactUsFailed: (store, action) => {
			store.contactUs.loading = false;
		},
		ResetFeedbackClearInput: (store) => {
			store.createFeedback.clearInput = false;
		},
	},
});

export const feedbackReducer = FeedbackSlice.reducer;
export const {
	initiateGetfeedbacks,

	getfeedbacksSuccessful,
	getfeedbacksFailed,
	emptysingleReviewData,
	getSingleReviewFailed,
	getSinglefeedbacksuccessful,
	initiateGetSingleReview,
	initiateDeleteReview,
	deleteReviewFailed,
	deletefeedbacksuccessful,
	initiateUpdateReview,
	updateReviewFailed,
	updatefeedbacksuccessful,
	createFeedbackFailed,
	createFeedbackSuccessful,
	initiateCreateFeedback,
	ResetFeedbackClearInput,
	getfeedbacksConversationFailed,
	getfeedbacksConversationSuccessful,
	initiateGetfeedbacksConversation,
	deleteFeedbackFailed,
	deleteFeedbackSuccessful,
	initiateDeleteFeedback,
	deleteFeedbackId,
	initiateContactUs,
	contactUsFailed,
	contactUsSuccessful,
} = FeedbackSlice.actions;

export const GetfeedbacksAction =
	({
		per_page = 40,
		product,
		customer,

		page,
	}: {
		per_page?: number;
		product?: string;
		customer?: string;

		page?: string | number;
	}) =>
	(dispatch: AppDispatch) => {
		const queryParams: Record<string, string | number> = { per_page };

		// Add parameters dynamically if they are provided
		if (product) queryParams.product = product;
		if (customer) queryParams.customer = customer;
		if (page) queryParams.page = page;
		const queryString = generateQueryString(queryParams);

		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `feedbacks/perUser?${queryString}`,
				method: 'GET',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateGetfeedbacks.type,
				onSuccess: getfeedbacksSuccessful.type,
				onError: getfeedbacksFailed.type,
			})
		);
	};

export const UpdateReview =
	(data: { status: number; slug: string }) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `feedbacks/update-status/${data.slug}`,
				method: 'GET',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateUpdateReview.type,
				onSuccess: updatefeedbacksuccessful.type,
				onError: updateReviewFailed.type,
				values: data,
			})
		);
	};
export const ContactUsAction =
	(data: { name: string; email: string; subject: string; message: string }) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appService,
				subUrl: `api/submit-contact-form`,
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateContactUs.type,
				onSuccess: contactUsSuccessful.type,
				onError: contactUsFailed.type,
				values: data,
			})
		);
	};

export const LoadFeedbackConversion =
	({ feedbackId }: { feedbackId: string }) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `feedback/${feedbackId}/responses`,
				method: 'GET',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateGetfeedbacksConversation.type,
				onSuccess: getfeedbacksConversationSuccessful.type,
				onError: getfeedbacksConversationFailed.type,
			})
		);
	};

export const GetSingleReview = (slug: string) => (dispatch: AppDispatch) => {
	dispatch(
		apiCallBegan({
			base_url: appAdminService,
			subUrl: `feedbacks/${slug}`,
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
			onStart: initiateGetSingleReview.type,
			onSuccess: getSinglefeedbacksuccessful.type,
			onError: getSingleReviewFailed.type,
		})
	);
};
export const EmptySingleReviewData = () => (dispatch: AppDispatch) => {
	dispatch({ type: emptysingleReviewData.type });
};

export const DeleteReview = (slug: string) => (dispatch: AppDispatch) => {
	dispatch(
		apiCallBegan({
			base_url: appAdminService,
			subUrl: `feedbacks/${slug}`,
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
			onStart: initiateDeleteReview.type,
			onSuccess: deletefeedbacksuccessful.type,
			onError: deleteReviewFailed.type,
		})
	);
};
export const CreateFeedbackAction =
	(values: FormData) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `feedback`,
				method: 'POST',
				headers: { 'Content-Type': 'multipart/form-data' },
				onStart: initiateCreateFeedback.type,
				onSuccess: createFeedbackSuccessful.type,
				onError: createFeedbackFailed.type,
				values,
			})
		);
	};
export const DeleteFeedbackAction =
	(id: string | number) => (dispatch: AppDispatch) => {
		dispatch({ type: deleteFeedbackId.type, payload: id });
		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `feedback/${id}`,
				method: 'DELETE',
				headers: { 'Content-Type': 'application/json' },
				onStart: initiateDeleteFeedback.type,
				onSuccess: deleteFeedbackSuccessful.type,
				onError: deleteFeedbackFailed.type,
			})
		);
	};
