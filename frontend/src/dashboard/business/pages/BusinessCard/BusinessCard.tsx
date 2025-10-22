import CreateBusinessCard from "@/dashboard/components/CustomiseStorefront/ModalsCustomiseStore/BusinessCardModals/CreateBusinessCard/CreateBusinessCard";
import CustomiseCardModal from "@/dashboard/components/CustomiseStorefront/ModalsCustomiseStore/BusinessCardModals/CustomiseCardModal/CustomiseCardModal";
import GetBusinessCard from "@/dashboard/components/CustomiseStorefront/ModalsCustomiseStore/GetBusinessCard/GetBusinessCard";
import { useAppSelector } from "@/store/hook";
import { getFromLocalStorage } from "@/utils/localStorageHandler";
import { useState } from "react";

function BusinessCard() {



	const renderContent = () => {
		const [userHasCard, isUserHasCard] = useState(false);
    
      const localStorageFirstBidTracker = "user-create-business_card";
      const [localItem, setlocalItem] = useState(
        getFromLocalStorage<boolean | null>(localStorageFirstBidTracker)
      );
    
	
		switch (userHasCard) {
			case true:
				return <CreateBusinessCard />;
			case false:
				return <GetBusinessCard  proceed={setlocalItem} setNewCardTracker={isUserHasCard} />;
			default:
				return <GetBusinessCard proceed={setlocalItem} setNewCardTracker={isUserHasCard} />;
		}
	};
	return renderContent();
}

export default BusinessCard;
