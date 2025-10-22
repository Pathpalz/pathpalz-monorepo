export interface ApiCallBeganPayload {
	base_url?: string;
	subUrl: string;

	method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

	headers?: { 'Content-Type': string };

	onStart?: string;

	onSuccess?: string;

	onError?: string;
	meta?: any;

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	values?: any;
}
