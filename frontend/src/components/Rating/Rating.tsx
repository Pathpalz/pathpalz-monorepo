import { Icon } from '@iconify/react/dist/iconify.js';
import "./Rating.css"
interface RatingProps {
  number: number;
}

function Rating({ number }: RatingProps) {
  const totalStars = 5;
  const filledStars = Math.min(number, totalStars); // Ensure max is 5
  const outlinedStars = totalStars - filledStars;

  return (
    <div className="site__rating">
      {Array.from({ length: filledStars }).map((_, index) => (
        <Icon key={`filled-${index}`} icon="ic:round-star" />
      ))}
      {Array.from({ length: outlinedStars }).map((_, index) => (
        <Icon key={`outlined-${index}`} icon="flowbite:star-outline" />
      ))}
    </div>
  );
}

export default Rating;
