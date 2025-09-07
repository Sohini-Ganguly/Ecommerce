import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, TrendingUp } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { products, collections } from '../data/products';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Home: React.FC = () => {
  const [newArrivals] = useState(products.filter(p => p.newArrival));
  const [trending] = useState(products.filter(p => p.bestSeller).slice(0, 4));
  
  useEffect(() => {
    // Update page title
    document.title = 'LayerUp - Premium Jackets | Layer Right. Style Bright.';
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[85vh] overflow-hidden">
        <Swiper
          spaceBetween={0}
          centeredSlides={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="h-full"
        >
          <SwiperSlide>
            <div className="relative w-full h-full">
              <img 
                src="/images/home1.2.jpg" 
                alt="Winter Collection" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="container-custom text-center">
                  <motion.h1 
                    className="text-white mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    Winter Essentials Collection
                  </motion.h1>
                  <motion.p 
                    className="text-white text-xl mb-8 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    Premium outerwear designed for the coldest conditions
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <Link to="/collections/winter-essentials" className="btn-primary">Shop Collection</Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="relative w-full h-full">
              <img 
                src='/images/home1.3.jpg'
                alt="Monsoon Collection" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="container-custom text-center">
                  <motion.h1 
                    className="text-white mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    Monsoon Ready Collection
                  </motion.h1>
                  <motion.p 
                    className="text-white text-xl mb-8 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    Stay dry and stylish with our premium waterproof jackets
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <Link to="/collections/monsoon-ready" className="btn-primary">Shop Collection</Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="relative w-full h-full">
              <img 
                src="https://images.pexels.com/photos/7438101/pexels-photo-7438101.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Luxury Collection" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="container-custom text-center">
                  <motion.h1 
                    className="text-white mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    LayerUp Luxe Collection
                  </motion.h1>
                  <motion.p 
                    className="text-white text-xl mb-8 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    Exceptional craftsmanship meets timeless style
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <Link to="/collections/layerup-luxe" className="btn-primary">Shop Collection</Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.h2 
            className="text-center mb-12"
            {...fadeInUp}
          >
            Featured Categories
          </motion.h2>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={fadeInUp} className="relative rounded-lg overflow-hidden group h-80">
              <img 
                src="https://img.freepik.com/free-photo/young-handsome-man-walking-down-street_1303-24594.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740" 
                alt="Men's Jackets" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-white text-2xl mb-2">Men</h3>
                <Link to="/shop?category=men" className="inline-flex items-center text-white hover:text-accent-300 transition-colors">
                  Shop Collection <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="relative rounded-lg overflow-hidden group h-80">
              <img 
                src="https://img.freepik.com/free-photo/expressive-young-woman-posing_176474-102018.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740" 
                alt="Women's Jackets" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-white text-2xl mb-2">Women</h3>
                <Link to="/shop?category=women" className="inline-flex items-center text-white hover:text-accent-300 transition-colors">
                  Shop Collection <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="relative rounded-lg overflow-hidden group h-80">
              <img 
                src="https://img.freepik.com/premium-photo/stylish-couple-models-vibrant-autumn-wear-against-warm-backdrop-heart-fall_1326977-7234.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740" 
                alt="Unisex Jackets" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-white text-2xl mb-2">Unisex</h3>
                <Link to="/shop?category=unisex" className="inline-flex items-center text-white hover:text-accent-300 transition-colors">
                  Shop Collection <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="relative rounded-lg overflow-hidden group h-80">
              <img 
                src="https://img.freepik.com/free-photo/girl-winter-city_1157-17485.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740" 
                alt="Winter Jackets" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-white text-2xl mb-2">Winter Jackets</h3>
                <Link to="/collections/winter-essentials" className="inline-flex items-center text-white hover:text-accent-300 transition-colors">
                  Shop Collection <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="relative rounded-lg overflow-hidden group h-80">
              <img 
                src="https://img.freepik.com/free-photo/close-up-picture-stylish-female-yellow-coat-wearing-hood-enjoying-rainy-weather-while-walking-outdoors_171337-3474.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740" 
                alt="Rainwear" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-white text-2xl mb-2">Rainwear</h3>
                <Link to="/collections/monsoon-ready" className="inline-flex items-center text-white hover:text-accent-300 transition-colors">
                  Shop Collection <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="relative rounded-lg overflow-hidden group h-80">
              <img 
                src="https://img.freepik.com/premium-photo/frontal-image-smiling-young-brunette-man-dark-blue-jumper-jeans-with-hands-him-pocket-isolated-grey-background-space-text_246930-1842.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740" 
                alt="Lightweight Jackets" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-white text-2xl mb-2">Lightweight</h3>
                <Link to="/collections/travel-light" className="inline-flex items-center text-white hover:text-accent-300 transition-colors">
                  Shop Collection <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-secondary-50">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <motion.h2 {...fadeInUp}>New Arrivals</motion.h2>
            <motion.div {...fadeInUp}>
              <Link to="/shop?sort=newest" className="btn-secondary">View All</Link>
            </motion.div>
          </div>
          
          <Swiper
            slidesPerView={1}
            spaceBetween={20}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
              1280: {
                slidesPerView: 4,
              },
            }}
            modules={[Pagination]}
            className="pb-12"
          >
            {newArrivals.map((product) => (
              <SwiperSlide key={product.id}>
                <motion.div 
                  className="card group hover-scale"
                  whileHover={{ y: -5 }}
                >
                  <div className="relative overflow-hidden pt-[100%]">
                    <img 
                      src={product.colors[0].images[0]} 
                      alt={product.name} 
                      className="absolute top-0 left-0 w-full h-full object-cover"
                    />
                    {product.onSale && (
                      <div className="absolute top-4 left-4 bg-accent-300 text-white text-sm font-medium px-2 py-1 rounded">
                        Sale
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black bg-opacity-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Link 
                        to={`/product/${product.id}`} 
                        className="bg-white text-primary-800 px-4 py-2 rounded-md font-medium transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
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
                    <div className="flex items-center">
                      {product.onSale && product.compareAtPrice ? (
                        <>
                          <span className="text-accent-400 font-semibold">${product.price.toFixed(2)}</span>
                          <span className="ml-2 text-secondary-400 text-sm line-through">${product.compareAtPrice.toFixed(2)}</span>
                        </>
                      ) : (
                        <span className="text-primary-800 font-semibold">${product.price.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Trending Now */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div 
            className="flex items-center mb-8"
            {...fadeInUp}
          >
            <TrendingUp size={24} className="text-accent-300 mr-2" />
            <h2 className="m-0">Trending Now</h2>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
          >
            {trending.map((product) => (
              <motion.div 
                key={product.id}
                variants={fadeInUp}
                className="card hover-scale"
              >
                <div className="relative overflow-hidden pt-[125%]">
                  <img 
                    src={product.colors[0].images[0]} 
                    alt={product.name} 
                    className="absolute top-0 left-0 w-full h-full object-cover"
                  />
                  {product.bestSeller && (
                    <div className="absolute top-4 left-4 bg-primary-800 text-white text-sm font-medium px-2 py-1 rounded">
                      Bestseller
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-lg mb-1 text-primary-800">{product.name}</h3>
                  <p className="text-secondary-600 text-sm mb-2">{product.type}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      {product.onSale && product.compareAtPrice ? (
                        <>
                          <span className="text-accent-400 font-semibold">${product.price.toFixed(2)}</span>
                          <span className="ml-2 text-secondary-400 text-sm line-through">${product.compareAtPrice.toFixed(2)}</span>
                        </>
                      ) : (
                        <span className="text-primary-800 font-semibold">${product.price.toFixed(2)}</span>
                      )}
                    </div>
                    <Link 
                      to={`/product/${product.id}`} 
                      className="text-primary-800 hover:text-primary-600 font-medium text-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className="text-center mt-10"
            {...fadeInUp}
          >
            <Link to="/shop?sort=bestselling" className="btn-primary">Shop All Bestsellers</Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-16 bg-secondary-50">
        <div className="container-custom">
          <motion.h2 
            className="text-center mb-12"
            {...fadeInUp}
          >
            Featured Collections
          </motion.h2>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
          >
            {collections.map((collection) => (
              <motion.div 
                key={collection.id}
                variants={fadeInUp}
                className="relative rounded-lg overflow-hidden group h-96"
              >
                <img 
                  src={collection.image} 
                  alt={collection.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-white text-2xl mb-2">{collection.name}</h3>
                  <p className="text-white/80 mb-4">{collection.description}</p>
                  <Link 
                    to={`/collections/${collection.id}`} 
                    className="btn-accent"
                  >
                    Explore Collection
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.h2 
            className="text-center mb-12"
            {...fadeInUp}
          >
            What Our Customers Say
          </motion.h2>
          
          <Swiper
            slidesPerView={1}
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            modules={[Pagination]}
            className="pb-12"
          >
            <SwiperSlide>
              <motion.div 
                className="bg-secondary-50 p-6 rounded-lg h-full flex flex-col"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="text-yellow-500" fill="currentColor" />
                  ))}
                </div>
                <p className="text-secondary-700 mb-4 flex-grow">
                  "I've tried many jackets over the years, but my Alpine Expedition Down Parka from LayerUp is by far the warmest I've owned. The quality is outstanding and it keeps me comfortable even in sub-zero temperatures."
                </p>
                <div className="flex items-center">
                  <img 
                    src="https://randomuser.me/api/portraits/men/32.jpg" 
                    alt="Customer" 
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <h4 className="font-medium text-primary-800">Michael Thompson</h4>
                    <p className="text-sm text-secondary-500">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
            <SwiperSlide>
              <motion.div 
                className="bg-secondary-50 p-6 rounded-lg h-full flex flex-col"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="text-yellow-500" fill="currentColor" />
                  ))}
                </div>
                <p className="text-secondary-700 mb-4 flex-grow">
                  "The Urban Commuter Raincoat is a game-changer for my daily commute. It's lightweight, completely waterproof, and looks professional enough for the office. Highly recommend!"
                </p>
                <div className="flex items-center">
                  <img 
                    src="https://randomuser.me/api/portraits/women/44.jpg" 
                    alt="Customer" 
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <h4 className="font-medium text-primary-800">Sarah Johnson</h4>
                    <p className="text-sm text-secondary-500">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
            <SwiperSlide>
              <motion.div 
                className="bg-secondary-50 p-6 rounded-lg h-full flex flex-col"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="text-yellow-500" fill="currentColor" />
                  ))}
                </div>
                <p className="text-secondary-700 mb-4 flex-grow">
                  "I bought the Heritage Leather Jacket as a gift for my husband, and he hasn't stopped wearing it since. The quality of the leather is exceptional, and the fit is perfect. Worth every penny!"
                </p>
                <div className="flex items-center">
                  <img 
                    src="https://randomuser.me/api/portraits/women/68.jpg" 
                    alt="Customer" 
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <h4 className="font-medium text-primary-800">Emily Rodriguez</h4>
                    <p className="text-sm text-secondary-500">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
            <SwiperSlide>
              <motion.div 
                className="bg-secondary-50 p-6 rounded-lg h-full flex flex-col"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="text-yellow-500" fill="currentColor" />
                  ))}
                </div>
                <p className="text-secondary-700 mb-4 flex-grow">
                  "The Breeze Lightweight Windbreaker is perfect for my trail runs. It's so light I barely notice I'm wearing it, but it provides just the right amount of protection from the wind and light rain."
                </p>
                <div className="flex items-center">
                  <img 
                    src="https://randomuser.me/api/portraits/men/75.jpg" 
                    alt="Customer" 
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <h4 className="font-medium text-primary-800">David Kim</h4>
                    <p className="text-sm text-secondary-500">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-primary-800 text-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <motion.div 
              className="mb-8 md:mb-0 md:mr-12 max-w-xl"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-white mb-4">Join Our Newsletter</h2>
              <p className="text-secondary-200 mb-0">
                Sign up to receive updates on new arrivals, special offers, and seasonal style tips.
              </p>
            </motion.div>
            
            <motion.form 
              className="w-full md:w-auto flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-grow px-4 py-3 rounded-md text-secondary-800 focus:outline-none focus:ring-2 focus:ring-accent-300 min-w-[250px]"
                required
              />
              <button 
                type="submit"
                className="btn-accent whitespace-nowrap"
              >
                Subscribe
              </button>
              <Link to="/FAQs">FAQs</Link>

            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;