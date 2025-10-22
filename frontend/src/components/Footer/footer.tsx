// import {
//   FaFacebook,
//   FaInstagram,
//   FaLinkedin,
//   FaTiktok,
//   FaTwitter,
// } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import './footer.css';
function Footer() {
  const facebook = 'https://www.facebook.com/profile.php?id=61563409156552';
  const linkedin =
    'https://www.linkedin.com/in/g-swift-165052322/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BpmeoirM9T8WPuanqaGCKhQ%3D%3D';
  const instagram =
    'https://www.instagram.com/gswift.official?utm_source=qr&igsh=amRnNWdlaDJoM3M4';
  const x = 'https://x.com/GSwift_official';
  const tiktok = 'https://vt.tiktok.com/ZGe78yaob/';

  const DirectTo = (param: string) => {
    switch (param) {
      case 'facebook':
        window.open(facebook, '_blank');
        break;
      case 'linkedin':
        window.open(linkedin, '_blank');
        break;
      case 'Instagram':
        window.open(instagram, '_blank');
        break;
      case 'x':
        window.open(x, '_blank');
        break;

      case 'tiktok':
        window.open(tiktok, '_blank');

        break;
      default:
        window.open('', '_blank');
        break;
    }
  };
  return (
    // <div className="footer">
    //   <div className="footer__back-to-top">
    //     <a href="#">Back to top</a>
    //   </div>
    //   <div className="footer__content">
    //     <div className="footer__section footer__section--1">
    //       <header className="footer__section-header">Martzync</header>
    //       <div className="footer__item footer__item--description">
    //         Martzync is a product of Pathpalz, a location-based technology
    //         company dedicated to help in your purchase experience. We connect
    //         you with reliable, timely, and friendly products.
    //       </div>
    //       <div className="footer__item footer__item--social_media_links">
    //         <FaFacebook onClick={() => DirectTo('facebook')} size={35} />
    //         <FaTwitter onClick={() => DirectTo('twitter')} size={35} />
    //         <FaLinkedin onClick={() => DirectTo('linkedin')} size={35} />
    //         <FaInstagram onClick={() => DirectTo('instagram')} size={35} />
    //         <FaTiktok onClick={() => DirectTo('tiktok')} size={35} />
    //       </div>
    //     </div>
    //     <div className="footer__section footer__section--2">
    //       <header className="footer__section-header">Quick Links</header>
    //       <div className="footer__item">
    //         {' '}
    //         <NavLink to={'/'}>Home</NavLink>
    //       </div>
    //       <div className="footer__item">Services</div>
    //       <div className="footer__item">Contact</div>
    //       <div className="footer__item">Disclaimer</div>
    //       <div className="footer__item">FAQ</div>
    //     </div>
    //     <div className="footer__section footer__section--3">
    //       <header className="footer__section-header">Contact Us</header>
    //       <div className="footer__item">info@pathpalz.com</div>
    //       <div className="footer__item">+234-8886-65589</div>
    //       <div className="footer__item">
    //         <div className="footer__subscribe-heading ">
    //           Subscribe to our Newsletter
    //         </div>
    //         <div className="footer__subscribe-form-control">
    //           <input type="text" className="footer__subscribe-input" />
    //         </div>
    //         <div className="footer__subscribe-button-crtl">
    //           <button className="footer__subscribe-btn">Subscribe</button>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div className="footer">
      <div className="footer__back-to-top">
        <a href="#">Back to top</a>
      </div>
      <div className="footer__content">
        <div className="footer__section">
          <header className="footer__section-header">PRODUCTS</header>
          <div className="footer__item">Escrow</div>
          <div className="footer__item">martzync</div>

        </div>
        <div className="footer__section">
          <header className="footer__section-header">OTHER PAGES</header>
          <div className="footer__item">
            {" "}
            <NavLink to={"/"}>Home</NavLink>
          </div>
          <div className="footer__item">
            <NavLink to={"/enquiry"}>Services</NavLink>
          </div>
          <div className="footer__item">Contact</div>
          <div className="footer__item">

            <NavLink to={"/policies/disclaimer"}>

              Disclaimer
            </NavLink>

          </div>
          <div className="footer__item">

            <NavLink to={"/policies/terms-conditions"}>

              Terms and Conditions
            </NavLink>

          </div>
          <div className="footer__item">
            <NavLink to={"/enquiry/help-center/faq"}>

              FAQ
            </NavLink>

          </div>
        </div>
        <div className="footer__section">
          <header className="footer__section-header">PALZYNC PAYMENT</header>
          <div className="footer__item">
            <NavLink to={"/gift-cards"}>Gift Card</NavLink>

          </div>
          <div className="footer__item">
            <NavLink to={"/bidding"}>Bidding</NavLink>
          </div>
          <div className="footer__item">Business card</div>
          <div className="footer__item">Shop with Escrow</div>
          <div className="footer__item">Upload Your Business</div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
