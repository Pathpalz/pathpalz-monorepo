interface ChatType {
	id: number;
	user_id: string;
	reference_code: string | null;
	severity: "Low" | "Medium" | "High"; // Adjust based on possible values
	status: "pending" | "progress" | "resolved"; // Adjust based on possible statuses
	images: string[];
	rating: string; // If numeric, consider changing to `number`
	description: string;
	deleted_at: string | null;
	created_at: string;
	updated_at: string;
}

interface PaginationLink {
	url: string | null;
	label: string;
	active: boolean;
}

interface PaginatedChatTypes {
	current_page: number;
	data: ChatType[];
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

interface ApiResponse {
	data: PaginatedChatTypes;
}
