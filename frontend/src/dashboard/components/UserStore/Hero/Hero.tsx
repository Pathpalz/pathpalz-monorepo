import "./Hero.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import heroBackground from "@/assets/dashboardscreen/storefront/dashboard_customisestorefront_backgroundimage_desktop.png";

const Hero = () => {
  const { storeInfo, loading: storefrontLoading } = useAppSelector(
    (state) => state.userStore.storeData
  );

  if (storefrontLoading) {
    //  if(customiseStoreLoading){
    //  if (true) {
    <section className="user-store-hero">
      <div className="user-store-hero-sub-container">
        <p className="user-store-hero-top-text">
          {storeInfo.storefront.store_description}
        </p>
        <p className="user-store-hero-middle-text">
          Discover trendy clothing, chic bags, and premium makeup essentials—all
          in one place. Unleash your best look effortlessly.
        </p>
        {/* <p className="user-store-hero-bottom-text">Shop the Collection Now</p> */}
      </div>
    </section>;
  }

  return (
    <section
      className="user-store-hero"
      style={{
        backgroundImage: storeInfo.store_customizations
          ?.headline_background_image
          ? `url(${storeInfo.store_customizations?.headline_background_image})`
          : `url(${heroBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className="hero-custom-overlay"
        style={{
          backgroundColor:
            storeInfo.store_customizations?.headline_overlay_colour,
          opacity: storeInfo.store_customizations?.headline_overlay_opacity,
        }}
      />
      <div className="user-store-hero-sub-container">
        <p
          className="user-store-hero-top-text"
          dangerouslySetInnerHTML={{
            __html: storeInfo.store_customizations?.headline_text,
          }}
        ></p>
        <p
          className="user-store-hero-middle-text"
          dangerouslySetInnerHTML={{
            __html: storeInfo.store_customizations?.headline_description,
          }}
        ></p>
        {/* <p className="user-store-hero-bottom-text">Shop the Collection Now</p> */}
      </div>
    </section>
  );
};

export default Hero;
