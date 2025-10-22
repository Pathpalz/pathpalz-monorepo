import { MoneyFormat } from "@/utils/oraganiseDigit";
import "./shoppingCartItem.css";
// import image3 from "@/assets/images/test/image 271.png";
import { CartItem } from "@/interfaces/cart";
import { correctImgPath } from "@/utils/correctImagePath";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";

function ShoppingCartItemContinue({
  item,
}: {
  item: CartItem;
  slug: string;
  total_price: string | number;
  discount_code_id: null | string;
}) {
  return (
    <div className="shopping-cart-item">
      <div className="shopping-cart-item__image">
        <img src={correctImgPath(item.product?.image[0]?.url)} alt="" />
      </div>
      <div className="shopping-cart-item__details">
        <div className="shopping-cart-item__info">
          <div className="shopping-cart-item__name">{item.product?.name}</div>
          <div className="shopping-cart-item__price">
            {getCurrencySymbolByCountryCode(item.product?.currency)}
            {MoneyFormat(item?.price)}
          </div>
        </div>
        <div className="shopping-cart-item__sold-by">
          Sold by{" "}
          <span className="shopping-cart-item__store-name">
            {`${item.product?.brand ? item.product?.brand + " Store" : "NIL"}`}
          </span>
        </div>
        <div className="shopping-cart-item__size">
          Size: {item.product?.size || "NIL"}
        </div>
        <div className="shopping-cart-item__color">
          Colour:{" "}
          {item.product?.colour ? (
            <input
              className="shopping-cart-item__color__input"
              type="color"
              value={item.product?.colour}
              disabled
            />
          ) : (
            "NIL"
          )}
        </div>
        <div className="shopping-cart-item__quantity">
          <span>Quantity:</span>
          {/* <Icon
						icon="ic:baseline-minus"
						onClick={DecrementItemQuantiy}
					/> */}
          <span className="shopping-cart-item__number shopping-cart-item__number__removeCtrl">
            {item?.quantity}
          </span>
          {/* <Icon
						icon="ic:baseline-plus"
						onClick={IncrementItemQuantiy}
					/> */}
        </div>
        {/* <div className="shopping-cart-item__delete">
					<span className="shopping-cart-item__delete-text">Delete:</span>
					<Icon
						icon="ic:outline-delete"
						onClick={RemoveItem}
					/>
				</div> */}
      </div>
    </div>
  );
}

export default ShoppingCartItemContinue;
