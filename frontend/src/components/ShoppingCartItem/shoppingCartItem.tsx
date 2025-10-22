import giftcardimg from "@/assets/images/test2/image 352.png";
import { CartItem } from "@/interfaces/cart";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useNavigate } from "react-router-dom";
import "./shoppingCartItem.css";
import { correctImgPath } from "@/utils/correctImagePath";
import { useAddToCart, useRemoveFromCart } from "@/states/cart";

function ShoppingCartItem({
  item,
  hideinCreDecreBtn,
}: {
  item: CartItem;
  slug: string;
  total_price: string | number;
  discount_code_id: null | string;
  hideinCreDecreBtn?: boolean;
}) {
  const navigate = useNavigate();
  const { mutate: addToCart } = useAddToCart();
  const { mutate: removeFromCart } = useRemoveFromCart();

  const addItem = () => {
    addToCart({
      product: item.product?.slug,
      quantity: 1,
      currency: item.product.currency,
      is_global: item.product.is_global,
    });
  };

  const removeItem = (qty: number) => {
    removeFromCart({
      product: item.product?.slug,
      quantity: qty,
      currency: item.product.currency,
      is_global: item.product.is_global,
    });
  };

  const navigateToProductDetails = (param: string) => {
    navigate(`/product/${param}`);
  };

  if (item.product_id) {
    return (
      <div className="shopping-cart-item__wrapper">
        <div className="shopping-cart-item">
          <div className="shopping-cart-item__image">
            <img src={correctImgPath(item.product?.image[0]?.url)} alt="" />
          </div>
          <div className="shopping-cart-item__details">
            <div className="shopping-cart-item__info">
              <div
                className="shopping-cart-item__name"
                onClick={() => navigateToProductDetails(item.product.slug)}
              >
                {item.product?.name}
              </div>
              <div className="shopping-cart-item__price">
                {getCurrencySymbolByCountryCode(item?.currency)}
                {MoneyFormat(item.price)}
              </div>
            </div>
            <div className="shopping-cart-item__sold-by">
              Sold by{" "}
              <span className="shopping-cart-item__store-name">
                {`${
                  item.product?.brand ? item.product?.brand + " Store" : "NIL"
                }`}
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
                  value={item?.product?.colour}
                  disabled
                />
              ) : (
                "NIL"
              )}
            </div>
            <div className="shopping-cart-item__quantity">
              <span>Quantity:</span>
              {!hideinCreDecreBtn && (
                <Icon icon="ic:baseline-minus" onClick={() => removeItem(1)} />
              )}
              <span
                className={`shopping-cart-item__number ${
                  hideinCreDecreBtn
                    ? "shopping-cart-item__number__removeCtrl"
                    : ""
                }`}
              >
                {item?.quantity}
              </span>
              {!hideinCreDecreBtn && (
                <Icon icon="ic:baseline-plus" onClick={addItem} />
              )}
            </div>
            <div className="shopping-cart-item__delete">
              <span className="shopping-cart-item__delete-text">Delete:</span>
              <Icon
                icon="ic:outline-delete"
                onClick={() => removeItem(item.quantity)}
              />
            </div>
            <div className="shopping-cart-item__price shopping-cart-item__price--tablet">
              {getCurrencySymbolByCountryCode(item?.currency)}
              {MoneyFormat(item.price)}
            </div>
          </div>
        </div>

        <div className="shopping-cart-item-sm__del-inc">
          <div className="shopping-cart-item__quantity shopping-cart-item__mobile">
            <span>Quantity:</span>
            {!hideinCreDecreBtn && (
              <Icon
                icon="ic:baseline-minus"
                className="shopping-cart-item__quantity__dec"
                onClick={() => removeItem(1)}
              />
            )}
            <span
              className={`shopping-cart-item__number ${
                hideinCreDecreBtn
                  ? "shopping-cart-item__number__removeCtrl"
                  : ""
              }`}
            >
              {item?.quantity}
            </span>
            {!hideinCreDecreBtn && (
              <Icon
                icon="ic:baseline-plus"
                className="shopping-cart-item__quantity__inc"
                onClick={addItem}
              />
            )}
          </div>
          <div className="shopping-cart-item__delete shopping-cart-item__mobile">
            <span className="shopping-cart-item__delete-text">Delete </span>
            <Icon
              icon="ic:outline-delete"
              onClick={() => removeItem(item.quantity)}
            />
          </div>
        </div>
      </div>
    );
  } else if (item.gift_card_order_id) {
    return (
      <div className="shopping-cart-item__wrapper">
        <div className="shopping-cart-item">
          <div className="shopping-cart-item__image">
            <img src={giftcardimg} alt="" />
          </div>
          <div className="shopping-cart-item__details">
            <div className="shopping-cart-item__info">
              <div className="shopping-cart-item__name">
                {item.product?.name}
              </div>
              <div className="shopping-cart-item__price">
                {getCurrencySymbolByCountryCode(item?.currency)}
                {MoneyFormat(item.price)}
              </div>
            </div>
            <div className="shopping-cart-item__sold-by">
              For:{" "}
              <span className="shopping-cart-item__store-name">
                {item.gift_card_order?.for}
              </span>
            </div>
            <div className="shopping-cart-item__size">
              Channel: {item.gift_card_order?.delivery_channel || "NIL"}
            </div>
            <div className="shopping-cart-item__color">
              Message: {item.gift_card_order?.message}
            </div>
            <div className="shopping-cart-item__quantity">
              <span>Quantity:</span>

              <span className="shopping-cart-item__number">
                {item?.quantity}
              </span>
            </div>
            <div className="shopping-cart-item__delete">
              <span className="shopping-cart-item__delete-text">Delete:</span>
              <Icon
                icon="ic:outline-delete"
                onClick={() => removeItem(item.quantity)}
              />
            </div>
            <div className="shopping-cart-item__price shopping-cart-item__price--tablet">
              {getCurrencySymbolByCountryCode(item?.currency)}
              {MoneyFormat(item.price)}
            </div>
          </div>
        </div>
        <div className="shopping-cart-item-sm__del-inc">
          <div className="shopping-cart-item__quantity shopping-cart-item__mobile">
            <span>Quantity:</span>

            <span
              className={`shopping-cart-item__number ${
                hideinCreDecreBtn
                  ? "shopping-cart-item__number__removeCtrl"
                  : ""
              }`}
            >
              {item?.quantity}
            </span>
          </div>
          <div className="shopping-cart-item__delete shopping-cart-item__mobile">
            <span className="shopping-cart-item__delete-text">Delete</span>
            <Icon
              icon="ic:outline-delete"
              onClick={() => removeItem(item.quantity)}
            />
          </div>
        </div>
      </div>
    );
  }
}

export default ShoppingCartItem;
