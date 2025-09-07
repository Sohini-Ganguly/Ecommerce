import React, { useEffect, useState } from 'react';
import { Product } from '../data/products';
import ProductCard from '../components/product/ProductCard';

const WishlistPage: React.FC = () => {
  const [wishlist, setWishlist] = useState<Product[]>([]);

  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setWishlist(storedWishlist);
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
      setWishlist(storedWishlist);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 pt-28 pb-16">
      <h1 className="text-4xl font-bold text-primary-800 mb-8">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p className="text-secondary-500 text-lg">Your wishlist is currently empty.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
