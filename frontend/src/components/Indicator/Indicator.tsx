interface IndicatorType {
	verified_text: string;
	unverified_text: string;
	verified_color?: string;
	unverified_color?: string;

}
import "./Indicator.css";

const Indicator: React.FC<IndicatorType> = ({
	verified_text,
	unverified_text,
	verified_color,
	unverified_color,

}) => {
	return (
		<div className="indicator__user-content">
			<div className="indicator__verified-user">
				<div
					className={`indicator__user-indicator-block indicator__user-indicator-block--green ${verified_color}`}
					style={{ backgroundColor: verified_color, color: verified_color }}
				></div>{" "}
				{verified_text}
			</div>
			<div className="indicator__unverified-user">
				{" "}
				<div
					className={`indicator__user-indicator-block indicator__user-indicator-block--red ${unverified_color}`}
					style={{
						backgroundColor: unverified_color,
						color: unverified_color,
					}}
				></div>{" "}
				{unverified_text}
			</div>
		</div>
	);
};

export default Indicator;
