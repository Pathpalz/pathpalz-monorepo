import image from "@/assets/images/no-product.png";
import "./ProductDisplayEmpty.css";

function ProductDisplayEmpty({ message, title }: { message?: string; title?: string; }) {
  return (
    <div className="product-display-empty">
      <div className="product-display-empty__message">{title ? title : "No product found"}</div>
      <div className="product-display-empty__description">
        {message ? message : "Looks like there's nothing here right now! Explore our collections to discover and add your favourites."
        }
      </div>
      <div className="product-display-empty__image-container">
        <img
          src={image}
          alt="No products found"
          className="product-display-empty__image"
        />
      </div>
    </div>
  );
}

export default ProductDisplayEmpty;
