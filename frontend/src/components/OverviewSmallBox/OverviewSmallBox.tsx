import React from "react";
import "./OverviewSmallBox.css"
interface OverviewSmallBoxType {
	title: string;
	icon: React.ReactNode;
	digit: string | number;
}
const OverviewSmallBox: React.FC<OverviewSmallBoxType> = ({
	title,
	icon,
	digit,
}) => {
	return (
		<div className="overview-small-box">
			<div className="overview-small-box__header">
				<div className="overview-small-box__icon">{icon}</div>
				<div className="overview-small-box__title">{title}</div>
			</div>
			<div className="overview-small-box__number">{digit}</div>
		</div>
	);
};

export default OverviewSmallBox;
