import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./ProductBox.css";
import SmallSaleCard from "@/components/SalesCardSmall/salescard";

function ProductBox({
	bidding = false,
	giftcard = false,
	product,
	heading,
}: {
	bidding?: boolean;
	giftcard?: boolean;
	product?: boolean;
	heading?: string;
}) {
	return (
		<div className="product-box-container">
			<div className="product-box-header">{heading}</div>
			<div className="product-box">
				<SmallSaleCard
					bidding={bidding}
					giftcard={giftcard}
					product={product}
				/>
				<SmallSaleCard
					bidding={bidding}
					giftcard={giftcard}
					product={product}
				/>
				<SmallSaleCard
					bidding={bidding}
					giftcard={giftcard}
					product={product}
				/>
				<SmallSaleCard
					bidding={bidding}
					giftcard={giftcard}
					product={product}
				/>
			</div>
			<div className="product-box-pagination">
				<button className="product-box-paginations">
					<FaChevronLeft size={10} />
				</button>
				<button className="product-box-paginations">
					<FaChevronRight size={10} />
				</button>
			</div>
		</div>
	);
}

export default  ProductBox;
