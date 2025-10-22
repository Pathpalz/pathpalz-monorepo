import { OrderItem, OrderReturnType, OrdersType } from "@/interfaces/order";
import { NavLink } from "react-router-dom";
function OrderProductDisplay({
  item,
  order,
  DirectToAddDelivery
}: {
  item: OrderReturnType;
  order: OrderItem;
  DirectToAddDelivery: (param: string) => void;
}) {
  // Class Names is within Ordered Product, the only place where the component is used
  return (<>

    <div className="return-ordered-product__order-details">

      <div className="return-ordered-product__item">
        <div className="return-ordered-product__item-image">
          <img
            src={
              order.product?.image?.length > 0
                ? order.product.image[0].url
                : ""
            }
            alt=""
          />
        </div>
        <div className="return-ordered-product__item-details">
          <div className="return-ordered-product__item-title">
            {order?.product?.name}
          </div>
          <div className="return-ordered-product__item-price">
            {/* {getCurrencySymbolByCountryCode(order?.currency)}{MoneyFormat(order?.price)} */}
          </div>
          <div className="return-ordered-product__item-order-number">
            Reason: {item.reason}
          </div>

          <div className="return-ordered-product__item-status">
            Status: {item?.status}
          </div>
          <div className="return-ordered-product__item-actions">
            <NavLink to={`/orders?orderSlug=${item.slug}`}>
              <button className="return-ordered-product__action-button">
                View Order
              </button>
            </NavLink>

          </div>
        </div>
      </div>
      {/* onClick={() => DirectToAddDelivery(product.product.slug)} */}
      <div className="return-ordered-product__options">
        <NavLink to={`/enquiry/return-refund/delivery?productSlug=${order?.product?.slug}&orderId=${item.order_id}`}>
          <div className="return-ordered-product__option" >Add delivery</div>
        </NavLink>
        <select name="" id="  " className="return-ordered-product__option">
          <option value="" disabled> Update Status</option>
          <option value="">Dispatched</option>
        </select>


        <div className="return-ordered-product__option">View Return</div>

      </div>
    </div>
  </>
  );
}

export default OrderProductDisplay;
