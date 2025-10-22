import image220 from "@/assets/images/test/Tramontina_Nesting_11.png";
import image395 from "@/assets/images/test2/image 395.png";
import { Icon } from "@iconify/react/dist/iconify.js";

import "./salescard.css";
import Rating from "@/components/Rating/Rating";
interface SmallSaleCardProps {
  bidding?: boolean;
}

function SmallSaleCard({
  bidding = false,
  giftcard = false,
  product = false,
}: {
  bidding?: boolean;
  giftcard?: boolean;
  product?: boolean;
}) {
  if (bidding) {
    return (
      <div className="small-sale-card">
        <div className="small-sale-card__image-container">
          <img src={image220} alt="" className="small-sale-card__image" />
        </div>
        <div className="small-sale-card__content">
          <p className="small-sale-card__brand">Shein</p>
          {!bidding && (
            <p className="small-sale-card__title">2 Pack Shirt for Woman</p>
          )}
          {!bidding && <Rating number={5} />}
          <div className="small-sale-card__pricing">
            <div className="small-sale-card__price">
              <span>£</span>
              <span>10.00</span>
            </div>
            {!bidding && (
              <div className="small-sale-card__rrp">
                <span>
                  RRP:{" "}
                  <Icon className="sale-card__price-symbol" icon="uil:pound" />
                  29.00
                </span>
              </div>
            )}

            {!bidding && (
              <div className="small-sale-card__shopping-cart">
                <Icon icon="game-icons:shopping-cart" />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } else if (giftcard) {
    return (
      <div className="small-sale-card">
        <div className="small-sale-card__image-container">
          <img src={image395} alt="" className="small-sale-card__image" />
        </div>
        <div className="small-sale-card__content">
          <p className="small-sale-card__brand"></p>

          <p className="small-sale-card__title">Linen Flora</p>

          {!bidding && <Rating number={5} />}
          <div className="small-sale-card__pricing">
            <div className="small-sale-card__price">
              <span>£</span>
              <span>10.00</span>
            </div>

            {!bidding && (
              <div className="small-sale-card__shopping-cart">
                <Icon icon="game-icons:shopping-cart" />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } else if (product) {
    return (
      <div className="small-sale-card">
        <div className="small-sale-card__image-container">
          <img src={image220} alt="" className="small-sale-card__image" />
        </div>
        <div className="small-sale-card__content">
          <p className="small-sale-card__brand">Shein</p>
          {!bidding && (
            <p className="small-sale-card__title">2 Pack Shirt for Woman</p>
          )}
          {!bidding && <Rating number={5} />}
          <div className="small-sale-card__pricing">
            <div className="small-sale-card__price">
              <span>£</span>
              <span>10.00</span>
            </div>
            {!bidding && (
              <div className="small-sale-card__rrp">
                <span>
                  RRP:{" "}
                  <Icon className="sale-card__price-symbol" icon="uil:pound" />
                  29.00
                </span>
              </div>
            )}

            {!bidding && (
              <div className="small-sale-card__shopping-cart">
                <Icon icon="game-icons:shopping-cart" />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default SmallSaleCard;
