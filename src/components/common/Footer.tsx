import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-800 text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and About */}
          <div>
            <Link to="/" className="flex items-center mb-4">
              <Logo className="h-10 w-auto text-white" />
              <span className="ml-2 text-xl font-heading font-bold">LayerUp</span>
            </Link>
            <p className="text-secondary-200 mb-6">
              Premium jackets for all seasons and styles. Layer right. Style bright.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent-300 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent-300 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent-300 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent-300 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/shop?category=men" className="text-secondary-200 hover:text-white transition-colors">
                  Men's Jackets
                </Link>
              </li>
              <li>
                <Link to="/shop?category=women" className="text-secondary-200 hover:text-white transition-colors">
                  Women's Jackets
                </Link>
              </li>
              <li>
                <Link to="/shop?category=unisex" className="text-secondary-200 hover:text-white transition-colors">
                  Unisex Collection
                </Link>
              </li>
              <li>
                <Link to="/collections/winter-essentials" className="text-secondary-200 hover:text-white transition-colors">
                  Winter Essentials
                </Link>
              </li>
              <li>
                <Link to="/collections/monsoon-ready" className="text-secondary-200 hover:text-white transition-colors">
                  Rainwear
                </Link>
              </li>
              <li>
                <Link to="/collections/travel-light" className="text-secondary-200 hover:text-white transition-colors">
                  Lightweight Jackets
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-secondary-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-secondary-200 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-secondary-200 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
             
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Help & Support</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="text-secondary-200 hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="text-secondary-200 hover:text-white transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="text-secondary-200 hover:text-white transition-colors">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link to="/size-guide" className="text-secondary-200 hover:text-white transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-secondary-200 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="text-secondary-200 hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-primary-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h4 className="text-lg font-semibold mb-2 text-white">Subscribe to our newsletter</h4>
              <p className="text-secondary-200 mb-4">Get the latest updates on new products and upcoming sales.</p>
              <form className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-grow px-4 py-2 rounded-md text-secondary-800 focus:outline-none focus:ring-2 focus:ring-accent-300"
                  required
                />
                <button
                  type="submit"
                  className="btn-accent whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Email and Phone */}
            <div className="space-y-2">
              <div className="flex items-start">
                <Mail size={20} className="text-accent-300 mr-2 mt-1" />
                <span className="text-secondary-200">
                  sohiniganguly854@gmail.com<br />
                  twisharastogi14@gmail.com
                </span>
              </div>
              <div className="flex items-center">
                <Phone size={20} className="text-accent-300 mr-2" />
                <span className="text-secondary-200">91 3456-123-456</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-primary-700 text-center text-secondary-400 text-sm">
          <p>&copy; {new Date().getFullYear()} LayerUp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
