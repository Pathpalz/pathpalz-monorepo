import "./MainStore.css";
import Navbar from "./Navbar/Navbar";
import Hero from "./Hero/Hero";
import ProductsSection from "./ProductsSection/ProductsSection";
import Footer from "./Footer/Footer";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";

import { GetUserStoreDataAction } from "@/store/slices/userstore";
import { useParams, useMatch } from "react-router-dom";

const MainStore = () => {
  const { storefrontId } = useParams<{ storefrontId: string }>();
  const match = useMatch("/:storefrontId/*");
  const extraPath = match?.params["*"] || "";

  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.userStore.storeData);

  const combinedString = extraPath
    ? `${storefrontId}/${extraPath}`
    : storefrontId;

  useEffect(() => {
    if (combinedString) dispatch(GetUserStoreDataAction(combinedString));
  }, [dispatch]);

  if (loading) {
    return <div>Loading... </div>;
  }

  return (
    <div className="main-store__container">
      <Navbar />
      <div className="row main-store__container__subcontainer">
        <Hero />
        <ProductsSection />
        <Footer />
      </div>
    </div>
  );
};

export default MainStore;
