import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const Header: React.FC = () => {
  const { cartCount } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">
        MyShop
      </Link>

      <nav className="flex items-center gap-6">
        <Link to="/shop" className="hover:underline">
          Shop
        </Link>

        <Link to="/cart" aria-label="View Cart" className="relative">
          <ShoppingBag size={24} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-red-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center font-semibold">
              {cartCount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
};

export default Header;
