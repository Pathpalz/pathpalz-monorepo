export interface paymentOption {
	id: number;
	slug: string;
	name: string;

	image: {
		slug: number;
		name: string;
		url: string;
	};
	media: [
		{
			id: number;
			model_id: number;
			model_type: string;
			uuid: string;
			collection_name: string;
			name: string;
			file_name: string;
			mime_type: string;
			disk: string;
			conversions_disk: string;
			size: number;
			manipulations: string[];
			custom_properties: string[];
			generated_conversions: string[];
			responsive_image: string[];
			order_column: number;
			original_url: string;
			preview_url: string;
		}
	];
}
