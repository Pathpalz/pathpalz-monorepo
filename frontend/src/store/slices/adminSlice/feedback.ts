import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "../../api";
import { appAdminService, appBusinessService } from "@/services/axios";
import { AppDispatch } from "../../configureStore";
import { ScrollToPageTop } from "@/utils/scrollToTop";
import generateQueryString from "@/utils/stringifyQueryParams";
import { Feedback } from "@/interfaces/feedback";

const initialState = {
	allReviews: {
		reviews: {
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
			slug: "",
			title: "",
			message: "",
			rating: "",
			user_id: null,
			status: "",
			product_id: null,
			product: null,
		},
		loading: true,
		errors: {},
	},
	updateReview: {
		loading: true,
		errors: {},
	},
	deleteReview: {
		errors: {},
		loading: true,
	},
	deleteFeedback: {
		errors: {},
		loading: true,
	},

	// FEEDBACK

	allFeedbacks: {
		feedbacks: [],
		loading: true,
		errors: {},
	},
	feedbackConversation: {
		data: {
			success: false,
			message: "",
			feedback: {
				id: 0,
				user: {
					id: "",
					name: "",
				},
				reference_code: null,
				severity: "Low",
				status: "pending",
				rating: "",
				description: "",
				images: null,
				created_at: "",
			},
			user_replies: [] as { [key: string]: any }[],
			admin_replies: [] as { [key: string]: any }[],
		},
		loading: true,
		errors: {},
	},
	adminReply: {
		loading: false,
		errors: {},
		clearInput: false,
	},
	changeFeedbackStatus: {
		loading: false,
		errors: {},
	},
};
const Feedback_Review_Slice = createSlice({
	name: "feedback_review",
	initialState,
	reducers: {
		initiateGetReviews: (store) => {
			store.allReviews.loading = true;
		},
		getReviewsSuccessful: (store, action) => {
			store.allReviews.loading = false;
			store.allReviews.reviews = action.payload;
			ScrollToPageTop();
		},
		getReviewsFailed: (store) => {
			store.allReviews.loading = false;
		},
		initiateGetSingleReview: (store) => {
			store.singleReview.errors = {};
		},
		getSingleReviewSuccessful: (store, action) => {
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
		updateReviewSuccessful: (store) => {
			store.updateReview.loading = true;
		},
		updateReviewFailed: (store, action) => {
			store.updateReview.loading = false;
			store.updateReview.errors = action.payload;
		},
		initiateDeleteReview: (store) => {
			store.deleteReview.loading = true;
		},
		deleteReviewSuccessful: (store) => {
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
		},
		deleteFeedbackFailed: (store) => {
			store.deleteFeedback.loading = false;
		},
		initiateAdminReply: (store) => {
			store.adminReply.loading = true;
		},
		adminReplySuccessful: (store, action) => {
			store.adminReply.loading = false;
			store.adminReply.clearInput = true;
			const data = action.payload;

			// Ensure `admin_replies` is always an array
			store.feedbackConversation.data.admin_replies = [
				...(store.feedbackConversation.data.admin_replies || []),
				{ ...(data?.data || {}) },
			];
		},
		userReplySuccessful: (store, action) => {
			store.adminReply.loading = false;
			const data = action.payload;
			store.adminReply.clearInput = true;

			// Ensure `admin_replies` is always an array
			store.feedbackConversation.data.user_replies = [
				...(store.feedbackConversation.data.user_replies || []),
				{ ...(data?.data || {}) },
			];
		},
		adminReplyFailed: (store, action) => {
			store.adminReply.loading = false;
			store.adminReply.errors = action.payload;
		},
		clearChatInputTracker: (store, action) => {
			store.adminReply.clearInput = false;
		},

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
		initiateFeedbackResolved: (store) => {
			store.changeFeedbackStatus.loading = true;
		},
		feedbackResolvedSuccessful: (store, action) => {
			store.changeFeedbackStatus.loading = false;
			store.feedbackConversation.data.feedback.status =
				action.payload.data.status;

			store.allFeedbacks.feedbacks.forEach((v: Feedback) => {
				if (v.id === action.payload.data.id) {
					v.status = action.payload.data.status;
				}
			});
		},
		feedbackResolvedFailed: (store) => {
			store.changeFeedbackStatus.loading = false;
		},
		initiateGetfeedbacksConversation: (store) => {
			store.feedbackConversation.loading = true;
		},
		getfeedbacksConversationSuccessful: (store, action) => {
			store.feedbackConversation.data = action.payload;
			store.feedbackConversation.loading = false;
		},
		getfeedbacksConversationFailed: (store, action) => {
			store.feedbackConversation.loading = false;
			store.feedbackConversation.errors = action.payload;
		},
		clearFeedbackConversation: (store) => {
			store.feedbackConversation.data = initialState.feedbackConversation.data;
		},
	},
});

export const feedbackReviewReducer = Feedback_Review_Slice.reducer;
export const {
	initiateGetReviews,
	getReviewsSuccessful,
	getReviewsFailed,
	emptysingleReviewData,
	getSingleReviewFailed,
	getSingleReviewSuccessful,
	initiateGetSingleReview,
	initiateDeleteReview,
	deleteReviewFailed,
	deleteReviewSuccessful,
	initiateUpdateReview,
	updateReviewFailed,
	updateReviewSuccessful,
	initiateGetfeedbacks,
	getfeedbacksSuccessful,
	getfeedbacksFailed,
	initiateGetfeedbacksConversation,
	getfeedbacksConversationFailed,
	getfeedbacksConversationSuccessful,
	clearFeedbackConversation,
	adminReplyFailed,
	adminReplySuccessful,
	initiateAdminReply,
	userReplySuccessful,
	feedbackResolvedFailed,
	feedbackResolvedSuccessful,
	initiateFeedbackResolved,
	clearChatInputTracker,
  deleteFeedbackFailed,
  deleteFeedbackSuccessful,
  initiateDeleteFeedback
} = Feedback_Review_Slice.actions;

export const GetReviews =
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
		if (product) queryParams.product = product;
		if (customer) queryParams.customer = customer;
		if (page) queryParams.page = page;
		const queryString = generateQueryString(queryParams);

		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `reviews?${queryString}`,
				method: "GET",
				headers: { "Content-Type": "application/json" },
				onStart: initiateGetReviews.type,
				onSuccess: getReviewsSuccessful.type,
				onError: getReviewsFailed.type,
			})
		);
	};

export const UpdateReview =
	(data: { status: number; slug: string }) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `reviews/update-status/${data.slug}`,
				method: "GET",
				headers: { "Content-Type": "application/json" },
				onStart: initiateUpdateReview.type,
				onSuccess: updateReviewSuccessful.type,
				onError: updateReviewFailed.type,
				values: data,
			})
		);
	};

export const GetSingleReview = (slug: string) => (dispatch: AppDispatch) => {
	dispatch(
		apiCallBegan({
			base_url: appAdminService,
			subUrl: `reviews/${slug}`,
			method: "GET",
			headers: { "Content-Type": "application/json" },
			onStart: initiateGetSingleReview.type,
			onSuccess: getSingleReviewSuccessful.type,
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
			subUrl: `reviews/${slug}`,
			method: "DELETE",
			headers: { "Content-Type": "application/json" },
			onStart: initiateDeleteReview.type,
			onSuccess: deleteReviewSuccessful.type,
			onError: deleteReviewFailed.type,
		})
	);
};
export const DeleteFeedbackAction =
	(id: string | number) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `feedback/${id}`,
				method: "DELETE",
				headers: { "Content-Type": "application/json" },
				onStart: initiateDeleteReview.type,
				onSuccess: deleteReviewSuccessful.type,
				onError: deleteReviewFailed.type,
			})
		);
	};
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
		if (product) queryParams.product = product;
		if (customer) queryParams.customer = customer;
		if (page) queryParams.page = page;
		const queryString = generateQueryString(queryParams);

		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `feedback?${queryString}`,
				method: "GET",
				headers: { "Content-Type": "application/json" },
				onStart: initiateGetfeedbacks.type,
				onSuccess: getfeedbacksSuccessful.type,
				onError: getfeedbacksFailed.type,
			})
		);
	};

export const LoadFeedbackConversion =
	(feedbackId: string | number) => (dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `feedback/${feedbackId}/responses`,
				method: "GET",
				headers: { "Content-Type": "application/json" },
				onStart: initiateGetfeedbacksConversation.type,
				onSuccess: getfeedbacksConversationSuccessful.type,
				onError: getfeedbacksConversationFailed.type,
			})
		);
	};

export const AdminReply =
	(data: {
		description: string;
		feedbackId: string | number;
		formData?: FormData;
	}) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `feedback/${data.feedbackId}/reply`,
				method: "POST",
				headers: { "Content-Type": "multipart/form-data" },
				onStart: initiateAdminReply.type,
				onSuccess: adminReplySuccessful.type,
				onError: adminReplyFailed.type,
				values: data.formData,
			})
		);
	};

export const UserReply =
	(data: {
		description: string;
		feedbackId: string | number;
		formData?: FormData;
	}) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appBusinessService,
				subUrl: `admin-reply/${data.feedbackId}/user-reply`,
				method: "POST",
				headers: { "Content-Type": "multipart/form-data" },
				onStart: initiateAdminReply.type,
				onSuccess: userReplySuccessful.type,
				onError: adminReplyFailed.type,
				values: data.formData,
			})
		);
	};
export const UpdateChatMessage =
	(data: { description: string; feedbackId: string | number }) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `feedback/${data.feedbackId}/reply`,
				method: "POST",
				headers: { "Content-Type": "application/json" },
				onStart: initiateAdminReply.type,
				onSuccess: adminReplySuccessful.type,
				onError: adminReplyFailed.type,
				values: data,
			})
		);
	};
export const ChangeFeedbackStatus =
	(data: { status: string; feedbackId: string | number }) =>
	(dispatch: AppDispatch) => {
		dispatch(
			apiCallBegan({
				base_url: appAdminService,
				subUrl: `feedbacks/${data.feedbackId}/complete`,
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				onStart: initiateFeedbackResolved.type,
				onSuccess: feedbackResolvedSuccessful.type,
				onError: feedbackResolvedFailed.type,
				values: { status: data.status },
			})
		);
	};
