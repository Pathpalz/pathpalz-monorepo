import { useNavigate } from "react-router-dom";
import "./BoxItem.css";
interface BoxItemType {
  img: string,
  title: string,
  description: string,
  additional?: string,
  link?: string,
}
function BoxItem({ img, title, description, link, additional }: BoxItemType) {
  const navigate = useNavigate();
  const visitLink = () => {
    if (link) navigate(`/enquiry/${link}`);
  };
  return (
    <div className="query-page__box-item">
      <div className="query-page__box-item__image-wrapper">
        <img
          src={img}
          alt=""
          className="query-page__box-item__image"
        />
      </div>
      <div className="query-page__box-item__content">
        <h4 className="query-page__box-item__title" onClick={visitLink}>
          {title}
        </h4>
        <p className="query-page__box-item__description">
          {description}
        </p>
        <br />

        <p className="query-page__box-item__description">
          {additional}
        </p>
      </div>
    </div>
  );
}

export default BoxItem;