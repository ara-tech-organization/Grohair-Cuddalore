import { Link } from "react-router-dom";
import styles from "./PrivacyPolicy.module.css";

const PrivacyPolicy = () => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Link to="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.effective}>
          <strong>Effective Date:</strong> March 2026
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          When you book an appointment or contact us, we may collect your name,
          email address, phone number, and treatment preferences.
        </p>

        <h2>2. How We Use Your Information</h2>
        <p>
          We use your information to schedule appointments, send appointment
          reminders, respond to your inquiries, and improve our services.
        </p>

        <h2>3. Data Protection</h2>
        <p>
          We implement appropriate security measures to protect your personal
          information. Your data is not sold or shared with third parties for
          marketing purposes.
        </p>

        <h2>4. Cookies & Analytics</h2>
        <p>
          Our website uses Google Analytics and Google Ads tags to understand
          website traffic and measure ad performance. These tools may use cookies
          to collect anonymous usage data.
        </p>

        <h2>5. Third-Party Services</h2>
        <p>
          We may use third-party services such as Google Maps and WhatsApp for
          communication and directions. These services have their own privacy
          policies.
        </p>

        <h2>6. Your Rights</h2>
        <p>
          You may request access to, correction of, or deletion of your personal
          data by contacting us at{" "}
          <a href="mailto:adgrocuddalore@gmail.com">
            adgrocuddalore@gmail.com
          </a>
          .
        </p>

        <h2>7. Contact Us</h2>
        <p>For any privacy-related concerns, please contact us:</p>
        <p>
          Advanced GroHair & GloSkin - Cuddalore
          <br />
          No. 1746/1B4, 1B5, Gedilam Bypass, near Anjaneyar Kovil Street,
          Thirupapuliyur, Cuddalore, Tamil Nadu 607002
          <br />
          Email:{" "}
          <a href="mailto:adgrocuddalore@gmail.com">
            adgrocuddalore@gmail.com
          </a>
          <br />
          Phone: +91 91598 56789
        </p>

        <Link to="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
