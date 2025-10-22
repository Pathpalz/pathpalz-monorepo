import { useAppSelector } from "@/store/hook";
import "./Footer.css";


const Footer = () => {
  const { storeInfo, loading: storefrontLoading } = useAppSelector(
    (state) => state.userStore.storeData
  );


  if (storefrontLoading) {
    return (
      <footer className="user-store-footer">
        <div className="user-store-footer-container">
          <div className="user-store-footer-subcontainer">
            <div>
              <div>Powered by Martzync</div>
              <div>product of pathpalz ltd</div>
              <div>Privacy Policy</div>
            </div>
            <div>
              <div>Powered by Martzync</div>
              <div>product of pathpalz ltd</div>
              <div>Privacy Policy</div>
            </div>
          </div>
        </div>
      </footer>
    );
  }
  return (
    <footer className="user-store-footer">
      <div className="user-store-footer-container">
        <div className="user-store-footer-subcontainer">
          <div>
            <div>Powered by Martzync</div>
            <div>product of pathpalz ltd</div>
            <div>Privacy Policy</div>
          </div>
          <div dangerouslySetInnerHTML={{ __html: storeInfo?.store_customizations?.footer_text }}>
            {/* <div>Powered by Martzync</div>
            <div>product of pathpalz ltd</div>
            <div>Privacy Policy</div> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;