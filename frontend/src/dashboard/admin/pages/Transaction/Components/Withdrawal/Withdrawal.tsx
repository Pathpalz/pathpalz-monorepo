import Cancel from '@/components/Cancel/Cancel';
import { PiWarningCircle } from 'react-icons/pi';
import "./Withdrawal.css";


interface WithdrawalComponentType {
  goFunc: (param: string) => void;
  close: (param: boolean) => void;
  to: string;
}

function WithdrawalComponent({ goFunc, to, close }: WithdrawalComponentType) {

  const nextComponent = () => {
    goFunc(to);
  };
  const closeComponent = () => {
    close(false);
  };
  return (
    <div className="admin-withdrawal-modal__withdraw-modal">
      <Cancel callbackFuncAction={closeComponent} />
      <h2 className="admin-withdrawal-modal__title">Withdraw</h2>
      <p className="admin-withdrawal-modal__subtitle">Enter your bank details</p>
      <div className="admin-withdrawal-modal__input-group">
        <input
          type="text"
          placeholder="Bank Name"
          // value={bankName}
          // onChange={(e) => setBankName(e.target.value)}
          className="admin-withdrawal-modal__input-field full-width"
        />
      </div>
      <div className="admin-withdrawal-modal__input-row">
        <div className="admin-withdrawal-modal__input-group">
          <label>Account Number</label>
          <input
            type="text"
            value="1234567890"
            readOnly
            className="admin-withdrawal-modal__input-field"
          />
          <p className="admin-withdrawal-modal__username">Matt Patrick</p>
        </div>
        <div className="admin-withdrawal-modal__input-group">
          <label>Amount</label>
          <input
            type="text"
            value="£0.00"
            readOnly
            className="admin-withdrawal-modal__input-field"
          />
          {/* <p className="admin-withdrawal-modal__warning-note"><PiWarningCircle size={16} /> Withdrawals are subject to a 3% fee</p> */}
        </div>
      </div>
      <div className="admin-withdrawal-modal__save-details">
        <input
          type="checkbox"
          // checked={saveDetails}
          // onChange={() => setSaveDetails(!saveDetails)}
          id="saveDetails"
        />
        <label htmlFor="saveDetails">Save account detail</label>
      </div>
      <button className="admin-withdrawal-modal__withdraw-button" onClick={nextComponent} >Withdraw</button>
    </div>
  );
}

export default WithdrawalComponent;