import PoliciesComponent from "../Components/PoliciesComponent/PoliciesComponent";
const termsHtml = {
  __html: `
  <div 
  style="display: flex; flex-direction: column; gap: 1.5rem;">
  <h1>Disclaimer</h1>

  <br/>
  <h2>1. General Disclaimer</h2>
  <p>Martzync provides the platform for buyers and sellers to transact but does not guarantee the accuracy, quality, or legality of the products sold on the platform. We do not endorse any seller or product listed on our platform.</p>


  <h2>2. No Warranty</h2>
<p>Martzync makes no warranties, express or implied, regarding the performance or functionality of the platform. We do not guarantee that the platform will be uninterrupted, error-free, or free from security vulnerabilities.</p>

  <h2>3. Third-Party Links</h2>
<p>The platform may contain links to third-party websites or services that are not controlled by Martzync. We are not responsible for the content, privacy practices, or availability of these third-party sites.</p>

  <h2>4. Use of the Platform</h2>
<p>Your use of Martzync is at your own risk. You are solely responsible for the accuracy of any content you provide and for any transactions conducted through your account.</p>
  
</div>`,
};

function Disclaimer() {
  return (
    <PoliciesComponent
      title="Disclaimer for this website"
      content={termsHtml}
    />
  );
}

export default Disclaimer;
