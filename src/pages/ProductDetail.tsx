import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShoppingBag, Heart, Truck, RotateCcw, Shield, ChevronDown, ChevronUp, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { getProductById, getRelatedProducts, Product } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { useCart } from '../contexts/CartContext';

 import { winterEssentials } from '../data/products';
import { streetwearJackets , travellight, monsoonReady,layerupLuxe} from "../data/products"; // adjust path as needed

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'description' | 'features' | 'reviews'>('description');
  const { addToCart } = useCart();
  const [wishlisted, setWishlisted] = useState(false);
  // const product = winterEssentials.find((item) => item.id === id);
  
  // Find the product and related products
 useEffect(() => {
  const foundProduct = winterEssentials.find((item) => item.id === id);
  if (foundProduct) {
    setProduct(foundProduct);
  }
}, [id]);

useEffect(() => {
const foundProduct = streetwearJackets.find((item) => item.id === id);
if (foundProduct) {
  setProduct(foundProduct);
}
}, [id]);

useEffect(() => {
  const foundProduct = travellight.find((item) => item.id === id);
  if (foundProduct) {
    setProduct(foundProduct);
  }
}, [id]);


useEffect(() => {
  const foundProduct = monsoonReady.find((item) => item.id === id);
  if (foundProduct) {
    setProduct(foundProduct);
  }
}, [id]);


useEffect(() => {
  const foundProduct = layerupLuxe.find((item) => item.id === id);
  if (foundProduct) {
    setProduct(foundProduct);
  }
}, [id]);

  useEffect(() => {
  if (id) {
    console.log('URL param id:', id); // ✅ Check what's coming
    const foundProduct = getProductById(id);
    console.log('Found Product:', foundProduct); // ✅ See if it's null
    if (foundProduct) {
      setProduct(foundProduct);
      setSelectedColor(foundProduct.colors[0].name);
      setSelectedSize(foundProduct.sizes[0]);
      setRelatedProducts(getRelatedProducts(foundProduct));
      document.title = `${foundProduct.name} | LayerUp`;
    }
  }
}, [id]);

  
  useEffect(() => {
  if (product) {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const exists = wishlist.some((item: Product) => item.id === product.id);
    setWishlisted(exists);
  }
}, [product]);

  // Reset selected options when product changes
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0].name);
      setSelectedSize(product.sizes[0]);
      setQuantity(1);
    }
  }, [product]);
  

  const handleWishlist = () => {
  if (!product) return;

  const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
  const index = wishlist.findIndex((item: Product) => item.id === product.id);

  if (index !== -1) {
    // Remove from wishlist
    wishlist.splice(index, 1);
    setWishlisted(false);
  } else {
    // Add to wishlist
    wishlist.push(product);
    setWishlisted(true);
  }

  localStorage.setItem('wishlist', JSON.stringify(wishlist));
};

  const handleAddToCart = () => {
    if (product && selectedColor && selectedSize) {
      const colorObj = product.colors.find(c => c.name === selectedColor);
      
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: colorObj ? colorObj.images[0] : '',
        quantity,
        size: selectedSize,
        color: selectedColor,
      });
    }
  };
  
  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };
  
  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };
  
  if (!product) {
    return (
      <div className="pt-28 pb-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Product not found</h2>
          <p className="mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/shop" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }
  
  // Find the selected color object
  const selectedColorObj = product.colors.find(c => c.name === selectedColor);

  return (
    <div className="pt-24 pb-16">
      <div className="container-custom">
        {/* Breadcrumbs */}
        <nav className="mb-8">
          <ol className="flex text-sm">
            <li className="text-secondary-500 hover:text-primary-600">
              <Link to="/">Home</Link>
            </li>
            <li className="mx-2 text-secondary-500">
              <ChevronRight size={16} />
            </li>
            <li className="text-secondary-500 hover:text-primary-600">
              <Link to="/shop">Shop</Link>
            </li>
            <li className="mx-2 text-secondary-500">
              <ChevronRight size={16} />
            </li>
            <li className="text-secondary-500 hover:text-primary-600">
              <Link to={`/shop?category=${product.gender}`}>{product.gender === 'men' ? "Men's" : product.gender === 'women' ? "Women's" : "Unisex"}</Link>
            </li>
            <li className="mx-2 text-secondary-500">
              <ChevronRight size={16} />
            </li>
            <li className="text-primary-800 font-medium">
              {product.name}
            </li>
          </ol>
        </nav>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            {selectedColorObj && (
              <>
                <Swiper
                  spaceBetween={10}
                  navigation={true}
                  thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mb-4 rounded-lg overflow-hidden"
                >
                  {selectedColorObj.images.map((image, index) => (
                    <SwiperSlide key={index}>
                      <div className="aspect-w-1 aspect-h-1">
                        <img 
                          src={image} 
                          alt={`${product.name} in ${selectedColor} - view ${index + 1}`} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                
                {selectedColorObj.images.length > 1 && (
                  <Swiper
                    onSwiper={setThumbsSwiper}
                    spaceBetween={10}
                    slidesPerView={4}
                    freeMode={true}
                    watchSlidesProgress={true}
                    modules={[FreeMode, Navigation, Thumbs]}
                    className="thumbs-swiper"
                  >
                    {selectedColorObj.images.map((image, index) => (
                      <SwiperSlide key={index}>
                        <div className="cursor-pointer rounded-md overflow-hidden">
                          <img 
                            src={image} 
                            alt={`Thumbnail ${index + 1}`} 
                            className="w-full h-20 object-cover"
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                )}
              </>
            )}
          </div>
          
          {/* Product Details */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-2">
                {product.onSale && (
                  <span className="inline-block bg-accent-300 text-white text-xs font-medium px-2 py-1 rounded mb-2">
                    Sale
                  </span>
                )}
                {product.newArrival && (
                  <span className="inline-block bg-primary-600 text-white text-xs font-medium px-2 py-1 rounded mb-2 ml-2">
                    New
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl sm:text-4xl font-bold text-primary-800 mb-2">{product.name}</h1>
              
              <div className="flex items-center mb-4">
                <div className="flex items-center text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                      className={i < Math.floor(product.rating) ? "text-yellow-500" : "text-secondary-300"}
                    />
                  ))}
                  <span className="ml-1 text-sm text-secondary-700">{product.rating}</span>
                </div>
                <span className="mx-2 text-secondary-300">|</span>
                <span className="text-sm text-secondary-500">{product.reviewCount} reviews</span>
              </div>
              
              <div className="mb-6">
                {product.onSale && product.compareAtPrice ? (
                  <div className="flex items-center">
                    <span className="text-3xl font-bold text-accent-400">${product.price.toFixed(2)}</span>
                    <span className="ml-3 text-xl text-secondary-400 line-through">${product.compareAtPrice.toFixed(2)}</span>
                    <span className="ml-3 bg-accent-50 text-accent-600 px-2 py-1 rounded-md text-sm font-medium">
                      Save ${(product.compareAtPrice - product.price).toFixed(2)}
                    </span>
                  </div>
                ) : (
                  <span className="text-3xl font-bold text-primary-800">${product.price.toFixed(2)}</span>
                )}
              </div>
              
              {/* Color options */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Color: <span className="font-normal">{selectedColor}</span>
                </label>
                <div className="flex space-x-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        selectedColor === color.name ? 'ring-2 ring-primary-500 ring-offset-2' : 'ring-1 ring-secondary-300'
                      }`}
                      title={color.name}
                    >
                      <span 
                        className="w-8 h-8 rounded-full border border-secondary-200" 
                        style={{ backgroundColor: color.value }}
                      />
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Size options */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-secondary-700">
                    Size: <span className="font-normal">{selectedSize}</span>
                  </label>
                 <Link to="/size-guide" className="text-sm text-primary-600 hover:text-primary-800">
  Size Guide
</Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-md text-sm font-medium ${
                        selectedSize === size
                          ? 'bg-primary-600 text-white'
                          : 'bg-white border border-secondary-300 text-secondary-700 hover:bg-secondary-50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Quantity selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Quantity
                </label>
                <div className="flex">
                  <div className="flex items-center border border-secondary-300 rounded-md">
                    <button
                      onClick={decrementQuantity}
                      className="px-3 py-2 text-secondary-500 hover:text-secondary-700"
                      disabled={quantity <= 1}
                    >
                      <ChevronDown size={18} />
                    </button>
                    <span className="w-12 text-center">{quantity}</span>
                    <button
                      onClick={incrementQuantity}
                      className="px-3 py-2 text-secondary-500 hover:text-secondary-700"
                    >
                      <ChevronUp size={18} />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Add to cart and wishlist buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
  <button
    onClick={handleAddToCart}
    className="btn-primary flex-1 flex items-center justify-center"
  >
    <ShoppingBag size={18} className="mr-2" />
    Add to Cart
  </button>
  <button
    onClick={handleWishlist}
    className={`btn-secondary flex items-center justify-center ${
      wishlisted ? 'text-red-500' : ''
    }`}
  >
    <Heart size={18} className="mr-2" fill={wishlisted ? 'currentColor' : 'none'} />
    {wishlisted ? 'Wishlisted' : 'Wishlist'}
  </button>
</div>

              
              {/* Product benefits */}
              <div className="border-t border-b border-secondary-200 py-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center">
                  <Truck size={20} className="text-primary-600 mr-3" />
                  <div>
                    <h4 className="text-sm font-medium text-secondary-900">Free Shipping</h4>
                    <p className="text-xs text-secondary-500">On orders over $100</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <RotateCcw size={20} className="text-primary-600 mr-3" />
                  <div>
                    <h4 className="text-sm font-medium text-secondary-900">Easy Returns</h4>
                    <p className="text-xs text-secondary-500">30-day return policy</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Shield size={20} className="text-primary-600 mr-3" />
                  <div>
                    <h4 className="text-sm font-medium text-secondary-900">2-Year Warranty</h4>
                    <p className="text-xs text-secondary-500">Quality guaranteed</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Product tabs */}
        <div className="mt-16">
          <div className="border-b border-secondary-200">
            <div className="flex overflow-x-auto">
              <button
                onClick={() => setActiveTab('description')}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'description'
                    ? 'border-b-2 border-primary-600 text-primary-800'
                    : 'text-secondary-600 hover:text-primary-800'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'features'
                    ? 'border-b-2 border-primary-600 text-primary-800'
                    : 'text-secondary-600 hover:text-primary-800'
                }`}
              >
                Features & Materials
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'reviews'
                    ? 'border-b-2 border-primary-600 text-primary-800'
                    : 'text-secondary-600 hover:text-primary-800'
                }`}
              >
                Reviews ({product.reviewCount})
              </button>
            </div>
          </div>
          
          <div className="py-8">
            <AnimatePresence mode="wait">
              {activeTab === 'description' && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-secondary-700 leading-relaxed">
                    {product.description}
                  </p>
                </motion.div>
              )}
              
              {activeTab === 'features' && (
                <motion.div
                  key="features"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-primary-800">Features</h3>
                      <ul className="list-disc pl-5 space-y-2 text-secondary-700">
                        {product.features.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-primary-800">Materials & Care</h3>
                      <ul className="list-disc pl-5 space-y-2 text-secondary-700">
                        {product.materials.map((material, index) => (
                          <li key={index}>{material}</li>
                        ))}
                        <li>Machine wash cold with similar colors</li>
                        <li>Do not bleach</li>
                        <li>Tumble dry low</li>
                        <li>Do not iron decoration</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
              
              {activeTab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 bg-secondary-50 p-6 rounded-lg">
                      <h3 className="text-2xl font-bold text-primary-800 mb-2">{product.rating}</h3>
                      <div className="flex items-center mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={18} 
                            fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                            className={i < Math.floor(product.rating) ? "text-yellow-500" : "text-secondary-300"}
                          />
                        ))}
                        <span className="ml-2 text-sm text-secondary-700">Based on {product.reviewCount} reviews</span>
                      </div>
                      
                      {/* Rating distribution */}
                      <div className="space-y-2 mb-6">
                        {[5, 4, 3, 2, 1].map(rating => {
                          // Mock distribution percentages
                          const percentage = 
                            rating === 5 ? 70 :
                            rating === 4 ? 20 :
                            rating === 3 ? 5 :
                            rating === 2 ? 3 :
                            2;
                          
                          return (
                            <div key={rating} className="flex items-center">
                              <div className="flex items-center w-12">
                                <span className="text-sm text-secondary-700">{rating}</span>
                                <Star size={14} className="ml-1 text-yellow-500" fill="currentColor" />
                              </div>
                              <div className="flex-grow mx-3 bg-secondary-200 rounded-full h-2">
                                <div 
                                  className="bg-yellow-500 h-2 rounded-full" 
                                  style={{ width: `${percentage}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-secondary-700 w-8">{percentage}%</span>
                            </div>
                          );
                        })}
                      </div>
                      
                      <button className="btn-primary w-full">Write a Review</button>
                    </div>
                    
                    <div className="lg:col-span-2 space-y-6">
                      {/* Mock reviews */}
                      <div className="border-b border-secondary-200 pb-6">
                        <div className="flex justify-between mb-2">
                          <div className="flex items-center">
                            <img 
                              src="https://randomuser.me/api/portraits/men/32.jpg" 
                              alt="Reviewer" 
                              className="w-10 h-10 rounded-full mr-3"
                            />
                            <div>
                              <h4 className="font-medium text-primary-800">Michael Thompson</h4>
                              <span className="text-sm text-secondary-500">March 15, 2025</span>
                            </div>
                          </div>
                          <div className="flex items-center text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={16} className="text-yellow-500" fill="currentColor" />
                            ))}
                          </div>
                        </div>
                        <h5 className="font-medium text-secondary-900 mb-2">Exceptional warmth and quality</h5>
                        <p className="text-secondary-700 mb-4">
                          I've tried many jackets over the years, but this is by far the warmest I've owned. The quality is outstanding and it keeps me comfortable even in sub-zero temperatures. The fit is perfect and the details are well thought out.
                        </p>
                        <div className="flex gap-2">
                          <img 
                            src="https://images.pexels.com/photos/6770028/pexels-photo-6770028.jpeg?auto=compress&cs=tinysrgb&w=100" 
                            alt="User review image" 
                            className="w-16 h-16 object-cover rounded-md"
                          />
                          <img 
                            src="https://images.pexels.com/photos/6770029/pexels-photo-6770029.jpeg?auto=compress&cs=tinysrgb&w=100" 
                            alt="User review image" 
                            className="w-16 h-16 object-cover rounded-md"
                          />
                        </div>
                      </div>
                      
                      <div className="border-b border-secondary-200 pb-6">
                        <div className="flex justify-between mb-2">
                          <div className="flex items-center">
                            <img 
                              src="https://randomuser.me/api/portraits/women/44.jpg" 
                              alt="Reviewer" 
                              className="w-10 h-10 rounded-full mr-3"
                            />
                            <div>
                              <h4 className="font-medium text-primary-800">Sarah Johnson</h4>
                              <span className="text-sm text-secondary-500">February 28, 2025</span>
                            </div>
                          </div>
                          <div className="flex items-center text-yellow-500">
                            {[...Array(4)].map((_, i) => (
                              <Star key={i} size={16} className="text-yellow-500" fill="currentColor" />
                            ))}
                            <Star size={16} className="text-secondary-300" />
                          </div>
                        </div>
                        <h5 className="font-medium text-secondary-900 mb-2">Great jacket, runs slightly large</h5>
                        <p className="text-secondary-700">
                          This jacket is perfect for my needs - it's warm, well-made, and looks great. The only reason I'm giving 4 stars instead of 5 is that it runs a bit large. I usually wear a medium, but should have ordered a small. Other than the sizing issue, it's an excellent product.
                        </p>
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-2">
                          <div className="flex items-center">
                            <img 
                              src="https://randomuser.me/api/portraits/men/75.jpg" 
                              alt="Reviewer" 
                              className="w-10 h-10 rounded-full mr-3"
                            />
                            <div>
                              <h4 className="font-medium text-primary-800">David Kim</h4>
                              <span className="text-sm text-secondary-500">January 12, 2025</span>
                            </div>
                          </div>
                          <div className="flex items-center text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={16} className="text-yellow-500" fill="currentColor" />
                            ))}
                          </div>
                        </div>
                        <h5 className="font-medium text-secondary-900 mb-2">Worth every penny</h5>
                        <p className="text-secondary-700">
                          I was hesitant about the price, but after using this jacket through several winter storms, I can confidently say it's worth every penny. The attention to detail is impressive - from the quality of the zippers to the thoughtfully placed pockets. It's not just functional, but stylish enough to wear around the city.
                        </p>
                      </div>
                      
                      <div className="flex justify-center">
                        <button className="px-6 py-2 border border-secondary-300 rounded-md text-secondary-700 hover:bg-secondary-50">
                          Load More Reviews
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Related products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;