import ProductPagination from "@/components/ProductPagination/ProductPagination";
import { GiftCardType } from "@/interfaces/giftcard";
import { decodedAuthToken } from "@/store/helpers/authToken";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { LoadGiftCardActivities, LoadGiftCardStatistics } from "@/store/slices/giftcard";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import moment from "moment";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./GiftCardBalance.css";
function GiftCardBalance() {
  const dispatch = useAppDispatch();
  const giftcardStore = useAppSelector(store => store.giftCard);
  useEffect(() => {
    if (decodedAuthToken()?.usertype !== "user") return;
    dispatch(LoadGiftCardActivities({}));
    dispatch(LoadGiftCardStatistics());

    return () => {

    };
  }, [decodedAuthToken()?.usertype]);

  return (
    <div className="gift-card-balance">
      <div className="gift-card-balance__top-banner"></div>
      <div className="gift-card-balance__container">
        <div className="gift-card-balance__wrapper">
          <div className="gift-card-balance__header">
            <div className="gift-card-balance__balance-info">
              <span className="gift-card-balance__label">
                Your Gift Card balance:{" "}
              </span>
              <span className="gift-card-balance__amount"> £{MoneyFormat(giftcardStore?.stats?.balance) || 0.00}</span>
            </div>
            <div className="gift-card-balance__actions">
              <NavLink to="/gift-cards/redeem">
                <button className="gift-card-balance__button">
                  Redeem a Gift Card
                </button>
              </NavLink>
              <NavLink to="/gift-cards/transfer">
                <button className="gift-card-balance__button">
                  Transfer Gift Card
                </button>
              </NavLink>
            </div>
          </div>
          <div className="gift-card-balance__shopping">
            <NavLink to="/gift-cards" >
              <span className="gift-card-balance__shopping-text">
                Start shopping
              </span>
            </NavLink>
          </div>
        </div>
        <div className="gift-card-balance__expiry-title">
          Upcoming Gift Card Expiry Dates
        </div>
        {
          giftcardStore?.stats.upcoming_expirations?.length > 0 ? giftcardStore?.stats.upcoming_expirations.map((data, index) => (
            <div key={index} className="gift-card-balance__expiry-info">
              <span className="gift-card-balance__expiry-amount">£0.00 (missing)</span>
              {moment(data.expiration_date).format("DD MMMM YYYY")}
            </div>
          )) : <div className="gift-card-balance__expiry-info">None yet</div>
        }

        <div className="gift-card-balance__activity">
          <table className="gift-card-balance__activity-table">
            <caption className="gift-card-balance__activity-caption">
              Gift Card Activity
            </caption>
            <thead>
              <tr className="gift-card-balance__table-header">
                <th className="gift-card-balance__table-cell">Date</th>
                <th className="gift-card-balance__table-cell">Description</th>
                <th className="gift-card-balance__table-cell">Amount</th>
                <th className="gift-card-balance__table-cell">
                  Closing balance
                </th>
              </tr>
            </thead>
            <tbody className="gift-card-balance__table-body">
              {giftcardStore?.activites?.data?.data?.length > 0 ?
                giftcardStore.activites.data.data.map((data: GiftCardType, index) => (
                  <tr className="gift-card-balance__table-row" key={index}>
                    <td className="gift-card-balance__table-cell">
                      {/* 19 December, 2024 */}
                      {moment(data.created_at).format("dd mmmm, YYYY")}
                    </td>
                    <td className="gift-card-balance__table-cell">
                      {data.description}
                      {/* <br /> */}
                      {/* Claim code: xxxxxx7ujk */}
                    </td>
                    <td className="gift-card-balance__table-cell">£{data.amount}</td>
                    <td className="gift-card-balance__table-cell">£{data.balance}</td>
                  </tr>
                ))
                : giftcardStore?.activites?.loading ? <tr className="site-loading gift-card-balance__table-row"><td colSpan={8} className="not-available"> Loading...</td></tr> : <tr className="gift-card-balance__table-row"><td className="not-available" colSpan={8}> No transaction record</td></tr>}
            </tbody>
          </table>
        </div>
        {giftcardStore?.activites?.data?.data?.length > 0 && <ProductPagination
          {...giftcardStore?.activites?.data}
          onPageChange={(page) => {
            dispatch(LoadGiftCardActivities({ page: page }));
          }}
        />}
        {/* <div className="gift-card-balance__pagination">
					<div className="gift-card-balance__pagination-item">
						<span className="gift-card-balance__pagination-icon">
							<Icon icon="fontisto:angle-left" />
						</span>
						<span className="gift-card-balance__pagination-text">Previous</span>
					</div>
					<div className="gift-card-balance__pagination-item">
						<span className="gift-card-balance__pagination-text">Next</span>
						<span className="gift-card-balance__pagination-icon">
							<Icon icon="fontisto:angle-right" />
						</span>
					</div>
				</div> */}
      </div>
    </div>
  );
}

export default GiftCardBalance;
