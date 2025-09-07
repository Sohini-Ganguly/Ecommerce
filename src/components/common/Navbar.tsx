import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search, ShoppingBag, User, Menu, X, Heart,
  ChevronDown, LogIn
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
// import { useUI } from '../../contexts/UIContext';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const navigate = useNavigate();
  // const { openCart } = useUI();
  const { cartItems } = useCart();
  const { isAuthenticated, signOut } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const navItems = [
    { name: 'Home', path: '/' },
    {
      name: 'Shop',
      path: '/shop',
      dropdown: [
        { name: 'Men', path: '/shop?category=men' },
        { name: 'Women', path: '/shop?category=women' },
        { name: 'Unisex', path: '/shop?category=unisex' },
      ]
    },
    {
      name: 'Collections',
      path: '/collections',
      dropdown: [
        { name: 'Winter Essentials', path: '/collections/winter-essentials' },
        { name: 'Streetwear Jackets', path: '/collections/streetwear-jackets' },
        { name: 'Travel Light', path: '/collections/travel-light' },
        { name: 'Monsoon Ready', path: '/collections/monsoon-ready' },
        { name: 'LayerUp Luxe', path: '/collections/layerup-luxe' },
      ]
    },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
    { name: 'FAQs', path: '/faq' },
  ];

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleDropdown = (item: string) => {
    setActiveDropdown(activeDropdown === item ? null : item);
  };

  const handleNavLinkClick = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
        }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <Logo className={`h-10 w-auto text-primary-800`} />
            <span className="ml-2 text-xl font-heading font-bold text-primary-800">
              LayerUp
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.dropdown ? (
                  <button
                    className="flex items-center text-base font-medium text-primary-800 hover:text-primary-600"
                    onClick={() => toggleDropdown(item.name)}
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {item.name}
                    <ChevronDown size={16} className="ml-1" />
                  </button>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `text-base font-medium ${isActive
                        ? 'text-primary-600 font-semibold'
                        : 'text-primary-800 hover:text-primary-600'
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                )}

                {item.dropdown && (
                  <AnimatePresence>
                    {activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5"
                        onMouseEnter={() => setActiveDropdown(item.name)}
                        onMouseLeave={() => setActiveDropdown(null)}
                      >
                        <div className="py-1">
                          {item.dropdown.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.path}
                              className="block px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-100"
                              onClick={handleNavLinkClick}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Right side icons + Search bar */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Inline Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden sm:flex items-center bg-white rounded-full border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-purple-500 transition"
            >
              <div className="pl-3 text-gray-400">
                <Search size={14} />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="w-32 sm:w-44 text-sm bg-transparent px-2 py-1.5 outline-none placeholder-gray-400 text-gray-800"
              />
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-r-full transition"
                aria-label="Search"
              >
                <Search size={14} />
              </button>
            </form>

            <Link
              to="/wishlist"
              className="p-2 rounded-full text-primary-800 hover:bg-primary-100"
            >
              <Heart size={20} />
            </Link>

            <button
              onClick={() => navigate('/cart')}
              className="p-2 rounded-full relative text-primary-800 hover:bg-primary-100"
            >
              <ShoppingBag size={20} />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-300 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>

            {/* Authentication Buttons */}
            {isAuthenticated ? (
              <>
                <Link to="/account" className="p-2 rounded-full text-primary-800 hover:bg-primary-100">
                  <User size={20} />
                </Link>
                <button
                  onClick={signOut}
                  className="ml-2 bg-red-500 text-white px-3 py-1.5 rounded hover:bg-red-600 transition"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/signin" className="p-2 rounded-full text-primary-800 hover:bg-primary-100">
                <LogIn size={20} />
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 rounded-full text-primary-800 hover:bg-primary-100"
              onClick={toggleMobileMenu}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white shadow-md overflow-hidden"
          >
            <nav className="container-custom py-4">
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item.name}>
                    {item.dropdown ? (
                      <div>
                        <button
                          onClick={() => toggleDropdown(item.name)}
                          className="flex items-center justify-between w-full py-2 text-primary-800"
                        >
                          <span className="font-medium">{item.name}</span>
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''
                              }`}
                          />
                        </button>

                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="pl-4 mt-2 border-l-2 border-primary-200"
                            >
                              {item.dropdown.map((subItem) => (
                                <Link
                                  key={subItem.name}
                                  to={subItem.path}
                                  className="block py-2 text-secondary-700"
                                  onClick={handleNavLinkClick}
                                >
                                  {subItem.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `block py-2 ${isActive ? 'text-primary-600 font-semibold' : 'text-primary-800'
                          }`
                        }
                        onClick={handleNavLinkClick}
                      >
                        {item.name}
                      </NavLink>
                    )}
                  </li>
                ))}

                <li className="pt-4 border-t border-secondary-200">
                  {isAuthenticated ? (
                    <>
                      <Link
                        to="/account"
                        className="flex items-center py-2 text-primary-800"
                        onClick={handleNavLinkClick}
                      >
                        <User size={18} className="mr-2" />
                        <span>My Account</span>
                      </Link>
                      <button
                        onClick={() => {
                          signOut();
                          handleNavLinkClick();
                        }}
                        className="mt-2 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
                      >
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <div className="space-y-2">
                      <Link
                        to="/signin"
                        className="flex items-center py-2 text-primary-800"
                        onClick={handleNavLinkClick}
                      >
                        <LogIn size={18} className="mr-2" />
                        <span>Sign In</span>
                      </Link>
                      <Link
                        to="/signup"
                        className="flex items-center py-2 text-primary-800"
                        onClick={handleNavLinkClick}
                      >
                        <User size={18} className="mr-2" />
                        <span>Sign Up</span>
                      </Link>
                    </div>
                  )}
                </li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
