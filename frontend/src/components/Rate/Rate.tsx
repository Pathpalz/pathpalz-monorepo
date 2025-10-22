import { useState } from "react";
import PropTypes from "prop-types"; // for prop validation
import { Icon } from "@iconify/react/dist/iconify.js";
import "./Rate.css";

interface RatingProps {
  number: number;
  onRate: (rating: number) => void;
}

function Rate({ number, onRate }: RatingProps) {
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [currentRating, setCurrentRating] = useState(number);

  const handleMouseEnter = (index: number) => {
    setHoveredRating(index);
  };

  const handleMouseLeave = () => {
    setHoveredRating(null);
  };

  const handleRatingClick = (index: number) => {
    setCurrentRating(index);
    onRate(index); // Notify the parent about the new rating
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const isFilled = i <= (hoveredRating || currentRating);
      stars.push(
        <span
          key={i}
          className={`rating__star ${isFilled ? "rating__star--filled" : ""}`}
          onClick={() => handleRatingClick(i)}
          onMouseEnter={() => handleMouseEnter(i)}
          onMouseLeave={handleMouseLeave}
        >
          <Icon
            icon={isFilled ? "ic:round-star" : "flowbite:star-outline"} // Conditional rendering of icons
            className="rating__icon"
          />
        </span>
      );
    }
    return stars;
  };

  return <div className="rating">{renderStars()}</div>;
}

// PropTypes for validation
Rate.propTypes = {
  number: PropTypes.number.isRequired,
  onRate: PropTypes.func.isRequired,
};

export default Rate;
