import { ProductType } from "@/interfaces/products";
import { NewAddToCart, updateLocalCart } from "@/store/slices/cart";
import toast from "react-hot-toast";

type CartItem = {
	product: ProductType;
	quantity: number;
  variation?:string;
};

class Cart {
	private items: CartItem[];

	constructor() {
		const storedCart = localStorage.getItem("cart");
		this.items = storedCart ? JSON.parse(storedCart) : [];
	}

	private saveCart(dispatch?: (param: any) => {}): void {
		localStorage.setItem("cart", JSON.stringify(this.items));
		let productDeepCopy = JSON.parse(JSON.stringify(this.items));

		if (dispatch)
			dispatch({ type: updateLocalCart.type, payload: productDeepCopy });
	}

	addToCart(product: ProductType, quantity: number,dispatch: any,variation?:string): void {
		const existingItem = this.items.find(
			(item) => item.product.id === product.id
		);

		if (existingItem) {
      existingItem.quantity += quantity;
			toast.success(`${product.name} quantity increased`);
			
		} else {
			let productDeepCopy = JSON.parse(JSON.stringify({ product, quantity,variation }));

			this.items.push(productDeepCopy);
			toast.success("Item added to cart");
		}
    this.saveCart(dispatch);
	}

	removeFromCart(productId: string, dispatch: any): void {
		this.items = this.items.filter((item) => item.product.id !== productId);
		this.saveCart(dispatch);
		toast.success("Item removed from cart");
	}
	loadCartIntoStore(dispatch: any): void {
		let productDeepCopy = JSON.parse(JSON.stringify(this.items));
		dispatch({ type: updateLocalCart.type, payload: productDeepCopy });
	}
	incrementQuantity(
		productId: string,
		quantity: number = 1,
		dispatch: any
	): void {
		const existingItem = this.items.find(
			(item) => item.product.id === productId
		);

		if (existingItem) {
			existingItem.quantity += quantity;
		}

		this.saveCart(dispatch);
	}
	decrementQuantity(
		productId: string,
		quantity: number = 1,
		dispatch: any
	): void {
		const existingItem = this.items.find(
			(item) => item.product.id === productId
		);

		if (existingItem && existingItem.quantity > quantity) {
			existingItem.quantity -= quantity;
		} else {
			// If quantity becomes zero or negative, remove the product from the cart
			this.removeFromCart(productId, dispatch);
		}
		this.saveCart(dispatch); // Save the updated cart to localStorage
	}
	// Get total price of items in the cart
	getTotalPrice(): number {
		return this.items.reduce((total, item) => {
			const price = parseFloat(item.product.price);
			return total + price * item.quantity;
		}, 0);
	}

	// Clear the cart from localStorage
	clearCart(dispatch: any): void {
		this.items = [];
		this.saveCart(dispatch); // Save the updated empty cart to localStorage
	}
	getCartItems(): CartItem[] {
		return this.items;
	}
	submitCartItem(dispatch: any): void {
		const arrayOfProduct = this.items.map((product) => ({
			product: product.product.slug,
			quantity: product.quantity,
      variation:product?.variation,
		}));
		if (arrayOfProduct.length === 0) {
			toast.error("No item in cart");
			return;
		}
		dispatch(NewAddToCart(arrayOfProduct));
	}
}

export default new Cart();
