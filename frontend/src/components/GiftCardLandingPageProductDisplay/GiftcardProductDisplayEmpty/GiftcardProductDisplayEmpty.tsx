import image from "@/assets/images/no-giftcard.png";
import "./GiftcardProductDisplayEmpty.css";

function GiftcardProductDisplayEmpty() {
  return (
    <div className="gift-card-product-display-empty">
      <div className="gift-card-product-display-empty__message">No Gift Cards Found</div>
      <div className="gift-card-product-display-empty__description">
      Looks like there are no gift cards available at the moment. Check back soon or explore other options!
      </div>
      <div className="gift-card-product-display-empty__image-container">
        <img
          src={image}
          alt="No products found"
          className="gift-card-product-display-empty__image"
        />
      </div>
    </div> 
  );
}

export default GiftcardProductDisplayEmpty;
