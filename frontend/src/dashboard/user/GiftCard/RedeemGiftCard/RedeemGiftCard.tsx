import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { decodedAuthToken } from "@/store/helpers/authToken";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { LoadGiftCardStatistics, RedeemGiftCardAction } from "@/store/slices/giftcard";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";
import "./RedeemGiftCard.css";

function RedeemGiftCard() {
    const dispatch = useAppDispatch()
    const [code,setCode] = useState("")
    const giftcardStore = useAppSelector(store=> store.giftCard)
    useEffect(() => {
      if(decodedAuthToken()?.usertype !== "user")return

     dispatch(LoadGiftCardStatistics())
   
     return () => {
       
     }
   }, [decodedAuthToken()?.usertype])

   const ClaimAction = ()=>{
    if(!code) return toast.error("giftcard code is required")
    dispatch(RedeemGiftCardAction(code))
   }
	return (

		<div className="redeem-gift-card">
			<div className="redeem-gift-card__top-banner"></div>
			<div className="redeem-gift-card__container">
				<div className="redeem-gift-card__wrapper">
					<div>
						<div className="redeem-gift-card__input-form">
							<div className="redeem-gift-card__balance-info">
								<span className="redeem-gift-card__label_text">
									Redeem a Martzync Gift Card{" "}
								</span>
							</div>
							<label
								htmlFor="

              "
								className="redeem-gift-card__form-label"
							>
								Enter claim code
							</label>
							<div>
								<input
									type="text"
									className="redeem-gift-card__form-field"
									value={code}
                  onChange={(value)=> setCode(value.target.value)}
								/>
							</div>
              <AsyncButton isLoading={giftcardStore.redeemGiftcard.loading} label="Apply to your balance">

							<button className="redeem-gift-card__submit-button" onClick={ClaimAction}>
								
							</button>
              </AsyncButton>
							<div className="redeem-gift-card__disclaimer">
								Note: The full value of the gift card will be added to your gift
								card balance.
								<span className="redeem-gift-card__terms-condition">
									View our terms and conditions.
								</span>
							</div>
						</div>
						<div className="redeem-gift-card__current-balance">
							Current Gift Card Balance:
							<span className="redeem-gift-card__amount"> £{MoneyFormat(giftcardStore?.stats?.balance)||0.00}</span>
						</div>
						<div className="redeem-gift-card__view-history">
							<NavLink to={"/gift-cards/balance"}>
								{" "}
								View balance history
							</NavLink>
						</div>
					</div>

					<div className="redeem-gift-card__shopping">
						<NavLink to={"/gift-cards"}>
							<span className="redeem-gift-card__shopping-text">
								Start shopping
							</span>
						</NavLink>
					</div>
				</div>
			</div>
		</div>
	);
}

export default RedeemGiftCard;
