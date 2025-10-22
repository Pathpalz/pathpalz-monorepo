import "./ProductTraffic.css"; // Import the external CSS file

interface ProductVsStandardType {
	productValue: number;
}
const ProductVsStandard: React.FC<ProductVsStandardType> = ({
	productValue,
}) => {
	// Standard value is fixed at 10,000
	const standardValue = 10000;

	// Calculate the percentage of the product value compared to the standard
	const productPercentage = (productValue / standardValue) * 100;

	// Ensure the percentage does not exceed 100%
	const productBarWidth = productPercentage > 100 ? 100 : productPercentage;

	return (
		<div className="container">
			{/* The product bar with dynamic width */}
			<div
				className="bar product-bar"
				style={{ width: `${productBarWidth}%` }}
			></div>
			{/* The standard bar with fixed width */}
			<div
				className="bar standard-bar"
				style={{ width: "100%" }}
			></div>
			<div className="label">
				Product Value: {productValue} / Standard Value: {standardValue}
			</div>
		</div>
	);
};

export default ProductVsStandard;
