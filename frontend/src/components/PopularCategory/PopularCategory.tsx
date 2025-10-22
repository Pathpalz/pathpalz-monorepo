import "./PopularCategory.css";
interface PopularCategoryType {
	title: string;
	image: string;
	BgColor: string;
}

function PopularCategory({ title, image, BgColor }: PopularCategoryType) {
	return (
		<div
			className="popular-categories-boxes"
			style={{ backgroundColor: BgColor }}
		>
			<div className="popular-categories-title">{title}</div>
			<div className="popular-categories-img-wrapper">
				<img
					src={image}
					className="popular-categories-img"
					alt=""
				/>
			</div>
		</div>
	);
}

export default PopularCategory;
