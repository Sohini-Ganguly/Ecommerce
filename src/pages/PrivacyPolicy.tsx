import React from "react";

const PrivacyandPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10">
        <h1 className="text-4xl font-bold text-primary-800 text-center mb-10">
          Privacy Policy
        </h1>

        {/* Intro */}
        <section className="mb-10">
          <p className="text-gray-600">
            At <strong>LayerUp</strong>, your privacy is our priority. This policy outlines how we collect, use, and protect your personal information when you use our website and services.
          </p>
        </section>

        {/* Information Collection */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">1. Information We Collect</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li><strong>Personal Info:</strong> Name, email, phone number, shipping address, payment info.</li>
            <li><strong>Usage Data:</strong> Pages visited, time spent, clicks, device type, browser type.</li>
            <li><strong>Cookies:</strong> Session ID, shopping preferences, and site performance data.</li>
          </ul>
        </section>

        {/* Usage */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">2. How We Use Your Information</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>To process and ship orders</li>
            <li>To provide customer support</li>
            <li>To send promotional emails and newsletters</li>
            <li>To enhance user experience and site performance</li>
          </ul>
        </section>

        {/* Data Protection */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">3. How We Protect Your Data</h2>
          <p className="text-gray-600">
            We use encryption (SSL), secure payment gateways, and strict access controls to protect your personal data. Your information is never sold or shared without consent.
          </p>
        </section>

        {/* Third-Party Services */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">4. Third-Party Services</h2>
          <p className="text-gray-600">
            We may share data with trusted services for analytics (e.g., Google Analytics), marketing, or order fulfillment. All third parties comply with data protection regulations.
          </p>
        </section>

        {/* Your Rights */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">5. Your Rights</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Request access to your data</li>
            <li>Correct or delete your data</li>
            <li>Unsubscribe from marketing emails at any time</li>
          </ul>
        </section>

        {/* Cookies */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">6. Cookies</h2>
          <p className="text-gray-600">
            We use cookies to personalize content, remember preferences, and track website performance. You can manage cookie preferences through your browser settings.
          </p>
        </section>

        {/* Updates */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">7. Changes to This Policy</h2>
          <p className="text-gray-600">
            We may update this privacy policy periodically. Changes will be reflected on this page with a new effective date.
          </p>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">8. Contact Us</h2>
          <p className="text-gray-600">
            If you have any questions or concerns, reach out to us at:<br />
            <a href="mailto:sohiniganguly854@gmail.com" className="text-accent-500 underline">sohiniganguly854@gmail.com</a> or <a href="mailto:twisharastogi14@gmail.com" className="text-accent-500 underline">twisharastogi14@gmail.com</a>
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyandPolicy;
