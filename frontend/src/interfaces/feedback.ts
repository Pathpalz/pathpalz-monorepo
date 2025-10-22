export interface Feedback {
	id: number;
	user?: {
		name: string;
		id: string;
	};
	usertype: "platform" | "business" | "user";
	user_id: string;
	reference_code: string | null;
	severity: "low" | "medium" | "high";
	status: "pending" | "in progress" | "resolved" | "progress";
	images: string[];
	rating: string | number;
	description: string;
	deleted_at: string | null;
	created_at: string;
	updated_at: string;
}

export interface PaginationLink {
	url: string | null;
	label: string;
	active: boolean;
}

export interface PaginatedFeedbacks {
	current_page: number;
	data: Feedback[];
	first_page_url: string;
	from: number;
	last_page: number;
	last_page_url: string;
	links: PaginationLink[];
	next_page_url: string | null;
	path: string;
	per_page: number;
	prev_page_url: string | null;
	to: number;
	total: number;
}
