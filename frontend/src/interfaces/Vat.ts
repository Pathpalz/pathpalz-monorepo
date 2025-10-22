export interface VatType {
	id: number;
	slug: string;
	country: string;
	currency: string;
	percentage: string;
	type: string;
	amount: string;
	expires_at: string | null;
	created_at: string;
	updated_at: string;
}
