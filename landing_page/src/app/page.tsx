import Hero from "@/components/hero";
import Navbar from "../components/navbar";
import Announcement from "@/components/announcement";
import Services from "@/components/services";
import Features from "@/components/features";
import DeliveryAreas from "@/components/deliveryAreas";
import JoinCommunity from "@/components/joinCommunity";
import AppPromo from "@/components/appPromo";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";
import SubscribeBanner from "@/components/subscribeBanner";
import WhyMartzync from "@/components/whyPalzync";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <Hero />
      <Announcement />
      <DeliveryAreas />
      <Testimonials />
      <Features />
      <Services />
      <WhyMartzync />
      <AppPromo />

      <SubscribeBanner />
      <Footer />
    </div>
  );
}
