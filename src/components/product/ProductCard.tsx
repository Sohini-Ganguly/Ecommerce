import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../data/products';
import { useCart } from '../../contexts/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const exists = wishlist.some((item: Product) => item.id === product.id);
    setWishlisted(exists);
  }, [product.id]);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const index = wishlist.findIndex((item: Product) => item.id === product.id);

    if (index !== -1) {
      wishlist.splice(index, 1);
      setWishlisted(false);
    } else {
      wishlist.push(product);
      setWishlisted(true);
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.colors[0].images[0],
      quantity: 1,
      size: product.sizes[0],
      color: product.colors[0].name,
    });
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card group hover:shadow-lg transition-all duration-300"
    >
      <div className="relative overflow-hidden pt-[125%]">
        <Link to={`/product/${product.id}`} className="block absolute inset-0 z-10">
          <img
            src={product.colors[0].images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Product badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-20">
          {product.onSale && (
            <span className="bg-accent-300 text-white text-xs font-medium px-2 py-1 rounded">
              Sale
            </span>
          )}
          {product.newArrival && (
            <span className="bg-primary-600 text-white text-xs font-medium px-2 py-1 rounded">
              New
            </span>
          )}
          {product.bestSeller && (
            <span className="bg-primary-800 text-white text-xs font-medium px-2 py-1 rounded">
              Bestseller
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-20">
          <button
            onClick={handleWishlist}
            className={`p-2 bg-white rounded-full shadow-md transition-colors ${
              wishlisted ? 'text-red-500' : 'text-secondary-400 hover:text-accent-300'
            }`}
            aria-label="Add to wishlist"
          >
            <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={handleAddToCart}
            className="p-2 bg-white rounded-full shadow-md text-secondary-400 hover:text-primary-600 transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingBag size={18} />
          </button>
        </div>

        {/* Quick shop overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
          <Link
            to={`/product/${product.id}`}
            className="bg-white text-primary-800 px-4 py-2 rounded-md font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            Quick View
          </Link>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center mb-1">
          <div className="flex items-center text-yellow-500">
            <Star size={16} fill="currentColor" />
            <span className="ml-1 text-sm text-secondary-700">{product.rating}</span>
          </div>
          <span className="mx-2 text-secondary-300">|</span>
          <span className="text-sm text-secondary-500">{product.reviewCount} reviews</span>
        </div>

        <h3 className="font-medium text-lg mb-1 text-primary-800">{product.name}</h3>

        <p className="text-secondary-600 text-sm mb-2">{product.type}</p>

        <div className="flex items-center">
          {product.onSale && product.compareAtPrice ? (
            <>
              <span className="text-accent-400 font-semibold">${product.price.toFixed(2)}</span>
              <span className="ml-2 text-secondary-400 text-sm line-through">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-primary-800 font-semibold">${product.price.toFixed(2)}</span>
          )}
        </div>

        {/* Color options */}
        <div className="mt-3 flex gap-1">
          {product.colors.map((color) => (
            <div
              key={color.name}
              className="w-4 h-4 rounded-full border border-secondary-200"
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
