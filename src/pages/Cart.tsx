import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const Cart: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="pt-28 pb-16 min-h-screen">
        <div className="container-custom">
          <div className="text-center py-16">
            <ShoppingBag size={48} className="mx-auto mb-4 text-secondary-400" />
            <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
            <p className="text-secondary-600 mb-8">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Link to="/shop" className="btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 min-h-screen">
      <div className="container-custom">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6 space-y-6">
                {cartItems.map((item) => (
                  <motion.div
                    key={`${item.id}-${item.size}-${item.color}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex flex-col sm:flex-row items-center gap-4 pb-6 border-b border-secondary-200 last:border-0 last:pb-0"
                  >
                    <div className="w-24 h-24 rounded-md overflow-hidden bg-secondary-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/fallback.jpg'; // optional fallback image
                        }}
                      />
                    </div>

                    <div className="flex-grow text-center sm:text-left">
                      <h3 className="font-medium text-lg mb-1">{item.name}</h3>
                      <p className="text-secondary-600 text-sm mb-2">
                        Size: {item.size} | Color: {item.color}
                      </p>
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="flex items-center border border-secondary-200 rounded-md">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.size, item.color, item.quantity - 1)
                            }
                            className="p-2 hover:bg-secondary-50"
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-4 py-2 border-x border-secondary-200">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.size, item.color, item.quantity + 1)
                            }
                            className="p-2 hover:bg-secondary-50"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <span className="font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() =>
                            removeFromCart(item.id, item.size, item.color)
                          }
                          className="text-error-500 hover:text-error-600"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-secondary-600">Subtotal</span>
                  <span className="font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Shipping</span>
                  <span className="text-success-500">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Tax</span>
                  <span className="font-medium">${(cartTotal * 0.1).toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-secondary-200">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-lg font-semibold">
                      ${(cartTotal + cartTotal * 0.1).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Link to="/checkout" className="btn-primary w-full justify-center">
                  Proceed to Checkout
                </Link>
                <Link to="/shop" className="btn-secondary w-full justify-center">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
