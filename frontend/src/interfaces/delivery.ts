export interface ShippingOption {
	id?:number;
	slug?: string;
	name?: string;
	price: string;
	currency: string;
	estimated_delivery_time?: string;
	description?:string;
  
	status?: boolean;
}

