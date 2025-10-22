
import BoxItem from "../Components/BoxItem/BoxItem";
import data from "../data";
import "./CustomerService.css";
const CustomerService = () => {


  return (
    <div className="customer-service-container">
      <h2 className="customer-service__heading">Customer Service</h2>
      <p className="customer-service__description">At Martzync, we prioritize customer satisfaction by ensuring seamless support and assistance through our Customer Service Feature.
        Whether you're a buyer, seller, or bidder, our dedicated support system is designed to resolve issues efficiently and enhance your shopping
        experience.</p>
      <CustomerServiceMenuComponent />
    </div>
  );
};

export default CustomerService;


export const CustomerServiceMenuComponent = () =>
(
  <div className="customer-service-customer-grid">
    {data.map((item, index) => (
      <BoxItem description={item.description} img={item.img} additional={item.additional} link={item.link} title={item.title} key={index} />
    ))}
  </div>);
