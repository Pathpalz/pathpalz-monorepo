import PoliciesComponent from '../Components/PoliciesComponent/PoliciesComponent';
const termsHtml = {
  __html: ` <h1>Privacy Policy</h1>

  <h2>1. Introduction</h2>
  <ul>
    <li>At Martzync, we value your privacy.</li>
    <li>This Privacy Policy explains how we collect, use, and protect your personal information when you use our platform.</li>
  </ul>

  <h2>2. Information We Collect</h2>
  <ul>
    <li>Personal Information: When you sign up or make a purchase, we collect personal details such as your name, email address, phone number, and payment information.</li>
    <li>Usage Data: We collect data about your usage of Martzync, including IP addresses, browser types, and interactions on the platform.</li>
  </ul>

  <h2>3. How We Use Your Information</h2>
  <ul>
    <li>Account Management: We use your information to create and manage your account, process payments, and provide customer support.</li>
    <li>Transaction Processing: Your payment and shipping information is used to complete purchases, process orders, and facilitate delivery.</li>
    <li>Marketing: We may use your information to send you promotional emails or notifications about offers and new features. You can opt-out of marketing communications at any time.</li>
    <li>Analytics: We use data analytics to improve our services, enhance the user experience, and track performance metrics.</li>
  </ul>

  <h2>4. How We Protect Your Information</h2>
  <p>
  We implement industry-standard security measures to protect your data from unauthorized access, disclosure, or alteration.
  Your payment details are securely processed via trusted payment gateways.
  </p>
  

  <h2>5. Sharing Your Information</h2>
  <ul>
    <li>Third-Party Services: We may share your information with trusted third-party services that assist with platform functionality, such as payment processors and delivery partners.</li>
    <li>Legal Requirements: We may disclose your information if required by law or in response to valid legal requests (e.g., subpoenas, court orders).</li>
  </ul>

  <h2>6. Your Rights</h2>
  <p>
  You have the right to access, update, or delete your personal information at any time.
  If you wish to exercise any of these rights, please contact our support team.
  </p>
  

  <h2>7. Cookies</h2>
  <p>
  
  Martzync uses cookies to enhance user experience.
  Cookies help us remember your preferences and track usage patterns.
  You can control cookie settings through your browser.
  </p>
  

  <h2>8. Changes to This Privacy Policy</h2>
  <p>
  We may update this Privacy Policy from time to time.
  Any changes will be posted on this page with an updated revision date.
  
  </p>
`
};



function PrivacyPolicy() {
  return (
    <PoliciesComponent
      title="Privacy Policy for this website"
      content={termsHtml}
    />

  );
}

export default PrivacyPolicy;