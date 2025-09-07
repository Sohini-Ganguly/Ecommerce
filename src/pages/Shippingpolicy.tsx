import React from "react";

const Shippingpolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-gray-800">
      <h1 className="text-4xl font-bold text-center text-primary-800 mb-10">Shipping Policy</h1>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Domestic Shipping (India)</h2>
        <p className="text-gray-600 leading-relaxed">
          We offer <strong>free standard shipping</strong> across India on all orders. Orders are processed within 1–2 business days
          and typically delivered within 4–7 business days. During sale periods or high demand, delivery times may be slightly extended.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">International Shipping</h2>
        <p className="text-gray-600 leading-relaxed">
          We currently do not offer international shipping. Stay tuned — we’re working on expanding globally soon!
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Order Tracking</h2>
        <p className="text-gray-600 leading-relaxed">
          Once your order ships, you'll receive a confirmation email with a tracking number and link to track your package in real time.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Delayed or Lost Packages</h2>
        <p className="text-gray-600 leading-relaxed">
          If your package is delayed or lost, please contact us at <a href="mailto:support@layerup.com" className="text-primary-600 underline">support@layerup.com</a>.
          We’ll do our best to resolve the issue promptly.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Need Help?</h2>
        <p className="text-gray-600 leading-relaxed">
          Our customer support is available 7 days a week from 10 AM – 6 PM IST. Reach us via email or through our <a href="/contact" className="text-primary-600 underline">Contact Page</a>.
        </p>
      </section>
    </div>
  );
};

export default Shippingpolicy;
