import React from "react";

const ReturnsandRefunds: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10">
        <h1 className="text-4xl font-bold text-primary-800 text-center mb-10">
          Returns & Refunds
        </h1>

        {/* Return Eligibility */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">Return Eligibility</h2>
          <p className="text-gray-600 mb-4">
            We want you to love your LayerUp purchase. If you're not completely satisfied, you may return your item(s) within <strong>15 days</strong> of delivery.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Items must be unused, unwashed, and in original packaging.</li>
            <li>All tags must be intact.</li>
            <li>Final sale or discounted items are non-returnable.</li>
          </ul>
        </section>

        {/* How to Return */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">How to Initiate a Return</h2>
          <p className="text-gray-600 mb-4">
            To start a return, simply email us at: <br />
            <a href="mailto:sohiniganguly854@gmail.com" className="text-accent-500 underline">sohiniganguly854@gmail.com</a> or <a href="mailto:twisharastogi14@gmail.com" className="text-accent-500 underline">twisharastogi14@gmail.com</a><br />
            Use the subject line: <strong>“Return Request - [Order ID]”</strong>
          </p>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Include your order number and reason for return.</li>
            <li>Our team will respond within 24–48 hours with return instructions.</li>
            <li>Ship the product back using a trackable shipping service.</li>
          </ol>
        </section>

        {/* Refund Process */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">Refunds</h2>
          <p className="text-gray-600 mb-4">
            Once we receive and inspect your returned item, you'll get a confirmation email. Refunds are issued to your original payment method within <strong>5–7 business days</strong>.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Shipping fees are non-refundable.</li>
            <li>Used or damaged items may receive partial refunds.</li>
          </ul>
        </section>

        {/* Exchanges */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">Exchanges</h2>
          <p className="text-gray-600">
            Need another size or color? Reach out to <a href="mailto:sohiniganguly854@gmail.com" className="text-accent-500 underline">sohiniganguly854@gmail.com</a> or <a href="mailto:twisharastogi14@gmail.com" className="text-accent-500 underline">twisharastogi14@gmail.com</a>, and we’ll help you get the right fit.
          </p>
        </section>

        {/* Questions */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">Still Have Questions?</h2>
          <p className="text-gray-600">
            Contact us at <a href="mailto:sohiniganguly854@gmail.com" className="text-accent-500 underline">sohiniganguly854@gmail.com</a> or <a href="mailto:twisharastogi14@gmail.com" className="text-accent-500 underline">twisharastogi14@gmail.com</a><br />
            Or call us at <strong>+1 (800) 123-4567</strong>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default ReturnsandRefunds;
