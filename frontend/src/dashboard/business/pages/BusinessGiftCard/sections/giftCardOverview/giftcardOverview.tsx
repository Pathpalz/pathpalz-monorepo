import { Icon } from "@iconify/react/dist/iconify.js";
import "./giftcardOverview.css";

interface GiftCardOverviewType {
  ChangeTab: (param: string) => void;
}
const GiftcardOverview: React.FC<GiftCardOverviewType> = ({ ChangeTab }) => {
  return (
    <div className="giftcard-overview">
      <div className="giftcard-overview__header">Gift Card</div>

      <div className="giftcard-overview__balance">
        <div className="giftcard-overview__balance-info">
          <div className="giftcard-overview__balance-label">
            Current Gift Card Balance
          </div>
          <div className="giftcard-overview__balance-amount">
            {/* £{MoneyFormat(giftcarsStats.total_balance) || 0} */}
          </div>
        </div>
        <div className="giftcard-overview__actions">
          <div
            className="giftcard-overview__action-create"
            onClick={() => {
              ChangeTab("Create");
            }}
          >
            Create Gift Card
          </div>
          <div
            className="giftcard-overview__action-redeem"
            onClick={() => ChangeTab("Redeem")}
          >
            Redeem Gift Card
          </div>
        </div>
      </div>

      <div className="giftcard-overview__reload">
        <div className="giftcard-overview__reload-icon">
          <Icon icon="mage:reload" height={30} width={30} />
        </div>
        <div className="giftcard-overview__reload-text">Reload Gift Card</div>
      </div>

      {/* <div className="giftcard-overview__transactions">
        {[giftCardStore.data.data.length] > 0 ? (
          <table className="giftcard-overview__transaction-table">
            <thead>
              <tr>
                <th>Transaction Type</th>
                <th>Gift Card Code</th>
                <th>Amount</th>
                <th>Expiration Date</th>
                <th>Description</th>
                <th>Store</th>
              </tr>
            </thead>
            <tbody>
              {[]
                .slice()
                .reverse()
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                .map((transaction: any, index) => (
                  <tr key={index}>
                    <td className="giftcard-overview__transaction-table_transaction_type">
                      {transaction.name}
                    </td>
                    <td className="giftcard-overview__transaction-table_transaction_giftcode">
                      {transaction.code}
                    </td>
                    <td>{transaction.amount}</td>
                    <td>{transaction.expiration_date || "NIL"}</td>
                    <td className="giftcard-overview__transaction-table_description">
                      {transaction.description}
                    </td>
                    <td>{transaction.storefront_id}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        ) : (
          <div className="giftcard-no-information-available">
            No Giftcard created yet
          </div>
        )}
      </div> */}
    </div>
  );
};

export default GiftcardOverview;
