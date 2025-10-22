import ProductBox from "@/components/ProductBox/ProductBox";
import "./ProductBoxRow.css";
function ProductBoxRow({
	bidding = false,
	giftcard = false,
	product = false,
	title,
}: {
	bidding?: boolean;
	giftcard?: boolean;
	product?: boolean;
	title?: string;
}) {
	return (
			<div className="product-box-row__product-boxes">
				<ProductBox
					bidding={bidding}
					giftcard={giftcard}
					product={product}
					heading={title}
				/>
				<ProductBox
					bidding={bidding}
					giftcard={giftcard}
					product={product}
					heading={title}
				/>
				<ProductBox
					bidding={bidding}
					giftcard={giftcard}
					product={product}
					heading={title}
				/>
			</div>
	);
}

export default ProductBoxRow;
