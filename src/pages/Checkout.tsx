import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
// import { CreditCard, Truck, Shield } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    sameAsShipping: true
  });

  // Redirect logic safely inside useEffect
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/signin?redirect=checkout');
    } else if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [isAuthenticated, cartItems, navigate]);

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handlePlaceOrder = () => {
    setLoading(true);

    // Simulate order processing
    setTimeout(() => {
      console.log('Order Placed Successfully!');
      console.log('Shipping Info:', shippingInfo);
      console.log('Payment Info:', paymentInfo);
      console.log('Cart Items:', cartItems);

      clearCart();
      navigate('/account/orders');
    }, 2000);
  };

  // Don't render page until auth/cart check completes
  if (!isAuthenticated || cartItems.length === 0) {
    return null;
  }

  return (
    <div className="pt-28 pb-16 min-h-screen bg-secondary-50 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-primary-800">Checkout</h2>

        {step === 1 && (
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleShippingSubmit}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold mb-2">Shipping Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="First Name" value={shippingInfo.firstName} onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })} required className="input" />
              <input placeholder="Last Name" value={shippingInfo.lastName} onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })} required className="input" />
            </div>
            <input placeholder="Email" value={shippingInfo.email} onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })} type="email" required className="input" />
            <input placeholder="Phone" value={shippingInfo.phone} onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })} type="tel" required className="input" />
            <input placeholder="Address" value={shippingInfo.address} onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })} required className="input" />
            <div className="grid grid-cols-3 gap-4">
              <input placeholder="City" value={shippingInfo.city} onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })} required className="input" />
              <input placeholder="State" value={shippingInfo.state} onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })} required className="input" />
              <input placeholder="Zip Code" value={shippingInfo.zipCode} onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })} required className="input" />
            </div>
            <button type="submit" className="btn-primary mt-4">Continue to Payment</button>
          </motion.form>
        )}

        {step === 2 && (
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handlePaymentSubmit}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold mb-2">Payment Details</h3>
            <input placeholder="Card Number" value={paymentInfo.cardNumber} onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })} required className="input" />
            <input placeholder="Cardholder Name" value={paymentInfo.cardName} onChange={(e) => setPaymentInfo({ ...paymentInfo, cardName: e.target.value })} required className="input" />
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="MM/YY" value={paymentInfo.expiry} onChange={(e) => setPaymentInfo({ ...paymentInfo, expiry: e.target.value })} required className="input" />
              <input placeholder="CVV" value={paymentInfo.cvv} onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })} required className="input" />
            </div>
            <div className="flex justify-between mt-6">
              <button type="button" onClick={() => setStep(1)} className="btn-secondary">Back</button>
              <button type="submit" className="btn-primary">Review & Confirm</button>
            </div>
          </motion.form>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-xl font-semibold mb-4">Review & Confirm</h3>
            <div className="text-secondary-700 mb-4">
              <p><strong>Name:</strong> {shippingInfo.firstName} {shippingInfo.lastName}</p>
              <p><strong>Email:</strong> {shippingInfo.email}</p>
              <p><strong>Phone:</strong> {shippingInfo.phone}</p>
              <p><strong>Address:</strong> {shippingInfo.address}, {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}, {shippingInfo.country}</p>
              <p className="mt-4"><strong>Total:</strong> ${cartTotal.toFixed(2)}</p>
            </div>

            <div className="flex justify-between mt-6">
              <button type="button" onClick={() => setStep(2)} className="btn-secondary">Back</button>
              <button
                type="button"
                onClick={handlePlaceOrder}
                className={`btn-primary ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                disabled={loading}
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
