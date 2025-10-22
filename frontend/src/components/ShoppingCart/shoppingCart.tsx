import { useAppDispatch, useAppSelector } from "@/store/hook";
import { selectCartItem } from "@/store/slices/cart";
import { Icon } from "@iconify/react/dist/iconify.js";
import { NavLink } from "react-router-dom";
import CheckoutSummary from "@/components/CheckoutSummary/checkoutSummary";
import ShoppingCartItem from "@/components/ShoppingCartItem/shoppingCartItem";
import "./shoppingCart.css";
import ShoppingCartEmpty from "@/components/ShoppingCart/ShoppingCartEmpty/ShoppingCartEmpty";
import { DotLoader } from "react-spinners";
import { ProductFeatureComponent } from "../ProductDetails/ProductDetails";
import { useClearCart, useGetCart } from "@/states/cart";
function ShoppingCart() {
  const dispatch = useAppDispatch();
  const { data: cart, isLoading: isCartLoading } = useGetCart();
  const { mutate: clearCart, isPending } = useClearCart();

  const selectedRows = useAppSelector((store) => store.cart.selectedRows);

  const handleRowCheckboxChange = (
    event: React.ChangeEvent<HTMLInputElement> | React.MouseEvent,
    id: number | string | undefined
  ): void => {
    if (id === undefined) return;

    const isChecked = (event.target as HTMLInputElement).checked;
    console.log(isChecked);
    if (isChecked) {
      dispatch(
        selectCartItem(
          [...selectedRows, id].filter((v, i, arr) => arr.indexOf(v) === i)
        )
      );
    } else {
      dispatch(selectCartItem(selectedRows.filter((rowId) => rowId !== id)));
    }
  };

  return (
    <div className="shopping-cart">
      <div className="shopping-cart__back-to-home">
        <NavLink to={"/"}>
          <span className="shopping-cart__left-angle">
            <Icon icon="fontisto:angle-left" />
          </span>
          <span>Back to home page</span>
        </NavLink>
      </div>
      <div className="shopping-cart__title">Your Shopping Basket</div>
      {isCartLoading ? (
        <div className="site-loading">
          <DotLoader size={30} color="var(--mid_dark-gray)" />
        </div>
      ) : !cart?.items || (cart?.items && cart?.items?.length <= 0) ? (
        <ShoppingCartEmpty />
      ) : (
        <>
          <button
            className="shopping-cart__remove-all"
            onClick={() => clearCart()}
            disabled={isPending}
          >
            {isPending ? "Removing" : "Remove all items"}
          </button>
          <div className="shopping-cart__sub-section">
            <div className="shopping-cart__items">
              {cart?.items?.map((v, index) => {
                return (
                  <div className="cart_item_checklist" key={v.id}>
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(v?.id || "")}
                      onChange={(e) => handleRowCheckboxChange(e, v.id)}
                      style={{ marginRight: "8px", width: "15px" }}
                    />
                    <ShoppingCartItem
                      key={index}
                      item={v}
                      slug={cart?.slug}
                      total_price={cart?.total_price}
                      discount_code_id={cart?.discount_code_id || null}
                    />
                  </div>
                );
              })}
            </div>
            <div className="shopping-cart__checkout-option">
              {cart?.items && <CheckoutSummary />}
            </div>
          </div>
        </>
      )}
      <ProductFeatureComponent />
    </div>
  );
}

export default ShoppingCart;
