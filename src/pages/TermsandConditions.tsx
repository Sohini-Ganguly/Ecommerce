import React from "react";

const TermsandConditions: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10">
        <h1 className="text-4xl font-bold text-primary-800 text-center mb-10">
          Terms & Conditions
        </h1>

        {/* Introduction */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">1. Overview</h2>
          <p className="text-gray-600">
            Welcome to <strong>LayerUp</strong>. By using our website, you agree to abide by the following terms and conditions. Please read them carefully before using or purchasing from our site.
          </p>
        </section>

        {/* Use of Site */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">2. Use of Our Website</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>You must be at least 18 years old to use this site or make purchases.</li>
            <li>All content, images, and text are property of LayerUp and may not be reproduced without permission.</li>
            <li>You agree not to misuse the site for fraudulent purposes or violate applicable laws.</li>
          </ul>
        </section>

        {/* Orders & Payments */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">3. Orders & Payments</h2>
          <p className="text-gray-600 mb-4">
            All orders are subject to availability and confirmation. We reserve the right to refuse or cancel any order.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Prices are listed in USD and may include applicable taxes.</li>
            <li>Payment must be completed through accepted methods before order processing.</li>
          </ul>
        </section>

        {/* Shipping & Returns */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">4. Shipping & Returns</h2>
          <p className="text-gray-600">
            Please refer to our <a href="/shipping-policy" className="text-accent-500 underline">Shipping Policy</a> and <a href="/return-policy" className="text-accent-500 underline">Returns & Refunds</a> pages for detailed information on our logistics and return procedures.
          </p>
        </section>

        {/* Privacy Policy */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">5. Privacy</h2>
          <p className="text-gray-600">
            Your use of this website is also governed by our <a href="/privacy-policy" className="text-accent-500 underline">Privacy Policy</a>. We respect your data and are committed to protecting it.
          </p>
        </section>

        {/* Modifications */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">6. Changes to Terms</h2>
          <p className="text-gray-600">
            LayerUp reserves the right to modify these terms at any time. Changes will be effective upon posting to this page. We encourage you to review them regularly.
          </p>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">7. Contact Us</h2>
          <p className="text-gray-600">
            For questions regarding these terms, contact us at: <br />
            <a href="mailto:sohiniganguly854@gmail.com" className="text-accent-500 underline">sohiniganguly854@gmail.com</a> or <a href="mailto:twisharastogi14@gmail.com" className="text-accent-500 underline">twisharastogi14@gmail.com</a>
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsandConditions;
