import image from "@/assets/images/no-product.png";
import "./BiddingPageProductDisplayEmpty.css";

function BiddingPageProductDisplayEmpty() {
  return (
    <div className="bidding-product-display-empty">
      <div className="bidding-product-display-empty__message">No Items Available for Bidding</div>
      <div className="bidding-product-display-empty__description">
      There’s nothing up for grabs right now! Check back later or explore other categories for great finds.
      </div>
      <div className="bidding-product-display-empty__image-container">
        <img
          src={image}
          alt="No products found"
          className="bidding-product-display-empty__image"
        />
      </div>
    </div>
  );
}

export default BiddingPageProductDisplayEmpty;
