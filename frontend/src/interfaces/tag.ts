export interface Tag {
	id: number;
	slug: string;
	name: string;
	description: string;
	action_type: string | null;
	action_data: object;
	is_active: boolean|null;
	created_at: string;
	updated_at: string;
}

interface PaginationLinks {
	url: string | null;
	label: string;
	active: boolean;
}

interface PaginatedResponse<T> {
	current_page: number;
	data: T[];
	first_page_url: string;
	from: number;
	last_page: number;
	last_page_url: string;
	links: PaginationLinks[];
	next_page_url: string | null;
	path: string;
	per_page: number;
	prev_page_url: string | null;
	to: number;
	total: number;
}
