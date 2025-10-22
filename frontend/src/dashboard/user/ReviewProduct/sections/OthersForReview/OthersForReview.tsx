import ProductSection from "@/components/SectionComponent/SectionComponent";
import bag3 from "@/assets/images/test/_M55701__LOUIS_VUITTON_ルイヴィトン_モノグラム_アンプラント_バッグ_スーパーコピー_STEAMER_スティーマー_PM_メンズ_ショルダーバッグ-removebg-preview 1.png";
import bag2 from "@/assets/images/test/Tessabit_Luxury_Boutique_-_Discover_the_New_Collections-removebg-preview 2.png";
import bag1 from "@/assets/images/test/Women_s_Designer_Bags___Purses_-_Luxury_Handbags-removebg-preview 1.png";
import "./OthersForReview.css"
const bags = [bag1, bag2, bag3];
function OthersForReview() {
	return (
		<div className="others-for-review">
			<ProductSection
				customClass="others-for-review__container"
				sectionTitle={"Review Items in this order"}
				productsImage={bags}
			/>
		</div>
	);
}

export default OthersForReview;
