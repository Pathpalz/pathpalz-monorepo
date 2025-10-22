import { useState } from "react";
import Item from "./sections/item/item";
import "./CreateBusinessCard.css";

function CreateBusinessCard() {
	const [tab, setTab] = useState<string>("Item");

	return (
		<div className="create-business-card">
			<div className="create-business-card__cover-image"></div>

			<div className="create-business-card__account-information">
				<section className="create-business-card__section">
					<div className="create-business-card__section--heading">
						<div
							className={`create-business-card__section--header ${
								tab === "Item"
									? "create-business-card__section-header--active"
									: ""
							} `}
						>
							{" "}
							Business Card
						</div>
					</div>
					{tab === "Item" && <Item switchTab={setTab} />}
					
				</section>
			</div>
		</div>
	);
}

export default CreateBusinessCard;
