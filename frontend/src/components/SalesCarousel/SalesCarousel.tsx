import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./SalesCarousel.css"; // Import external CSS
import SaleCard from "../SalesCard/salescard";

interface Props {
  biddingProducts: any[]; // Replace with the correct type for your product data
}

const SaleCarousel: React.FC<Props> = ({ biddingProducts }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 900; 
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="sale-carousel__main-section">
      {/* Previous Button */}
      <button onClick={() => scroll("left")} className="sale-carousel-button left">
        <FaChevronLeft size={24} />
      </button>
      <div className="sale-carousel-container" >


      {/* Scrollable Card Container */}
      <div  className="sale-carousel-wrapper" ref={scrollContainerRef}>
        {biddingProducts.map((data, index) => (
          <SaleCard key={index} BiddingProductData={data} />
        ))}
      </div>
        </div>

      {/* Next Button */}
      <button onClick={() => scroll("right")} className="sale-carousel-button right">
        <FaChevronRight size={24} />
      </button>
    </div>
  );
};

export default SaleCarousel;
