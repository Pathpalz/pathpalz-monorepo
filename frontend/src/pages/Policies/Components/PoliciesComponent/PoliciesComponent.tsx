import QueryPages from "@/pages/QueryPages/QueryPages";
import "./PoliciesComponent.css";
import HelpCenter from "@/pages/HelpCenter/HelpCenter";
import WhySell from "@/pages/QueryPages/WhySell/WhySell";
import CustomerService, { CustomerServiceMenuComponent } from "@/pages/QueryPages/customerservice/CustomerService";

interface PoliciesComponentType {
  title: string;
  content: { __html: string | TrustedHTML; };
}

function PoliciesComponent({ title, content }: PoliciesComponentType) {
  return (
    <div className="policy">

      <h2 className="policy__title">{title}</h2>
      <p className="policy__content" dangerouslySetInnerHTML={content}></p>
     
     <div className="policy__customer-service-menu">
       <CustomerServiceMenuComponent />
      </div>
    </div>
  );
}

export default PoliciesComponent;
 