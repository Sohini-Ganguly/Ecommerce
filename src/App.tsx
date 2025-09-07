import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/navigation';

// Layouts
import MainLayout from './layouts/MainLayout';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import UserDashboard from './pages/UserDashboard';
import Collections from './pages/Collections';
import About from './pages/About';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import NotFound from './pages/NotFound';
import FAQs from './pages/FAQs';
import SearchResults from './pages/SearchResults';
import SearchModal from './components/SearchModal';
import WishlistPage from './pages/WishlistPage';
import Shippingpolicy from './pages/Shippingpolicy';
import SizeGuide from './pages/SizeGuide';
import TermsandConditions from './pages/TermsandConditions';
import ReturnsandRefunds from './pages/ReturnsandRefunds';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Orders from './pages/Orders'


// import ReturnsandRefunds from './pages/ReturnsandRefunds';


// 🔥 Collection Pages
import WinterEssentials from './pages/WinterEssentials';
import StreetwearJackets from './pages/StreetwearJackets';
import TravelLight from './pages/TravelLight';
import MonsoonReady from './pages/MonsoonReady';
import LayerupLuxe from './pages/LayerupLuxe';

// Context providers
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import { UIProvider } from './contexts/UIContext';

function App() {
  return (
    <Router>
      <UIProvider>
        <AuthProvider>
          <CartProvider>
            <AnimatePresence mode="wait">
              <SearchModal />

              <Routes>
                <Route path="/" element={<MainLayout />}>
                  <Route index element={<Home />} />
                  <Route path="shop" element={<Shop />} />
                  <Route path="product/:id" element={<ProductDetail />} />
                  <Route path="cart" element={<Cart />} />
                  <Route path="checkout" element={<Checkout />} />
                  <Route path="signin" element={<SignIn />} />
                  <Route path="signup" element={<SignUp />} />
                  <Route path="account/*" element={<UserDashboard />} />
                  <Route path="/account/orders" element={<Orders />} />

                  {/* 🔥 Collection Landing + Separate Pages */}
                  <Route path="collections" element={<Collections />} />
                  <Route path="collections/winter-essentials" element={<WinterEssentials />} />
                  <Route path="collections/streetwear-jackets" element={<StreetwearJackets />} />
                  <Route path="collections/travel-light" element={<TravelLight />} />
                  <Route path="collections/monsoon-ready" element={<MonsoonReady />} />
                  <Route path="collections/layerup-luxe" element={<LayerupLuxe />} />

                  <Route path="about" element={<About />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="blog" element={<Blog />} />
                  <Route path="faq" element={<FAQs />} />
                  <Route path="search" element={<SearchResults />} />
                  <Route path="wishlist" element={<WishlistPage />} />
                  <Route path="*" element={<NotFound />} />
                  <Route path="shipping-policy" element={<Shippingpolicy />} />
                  <Route path="size-guide" element={<SizeGuide />} />
                  <Route path="terms-conditions" element={<TermsandConditions/>} />
                  <Route path="return-policy" element={<ReturnsandRefunds />} />
                  <Route path="privacy-policy" element={<PrivacyPolicy />} />

                </Route>
              </Routes>
            </AnimatePresence>
          </CartProvider>
        </AuthProvider>
      </UIProvider>
    </Router>
  );
}

export default App;
