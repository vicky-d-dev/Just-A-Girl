import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductProvider from './products/ProductContext';
import Navbar from './layout/navbar/Navbar';
import Footer from './layout/Footer';
import ScrollToTop from './layout/ScrollToTop';
import Home from './pages/home/Home';
import Shop from './pages/Shop';
import ShopCategory from './pages/ShopCategory';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/checkout/Checkout';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Search from './pages/Search';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

import Services from './pages/services/Services';
import TrackOrder from './pages/services/TrackOrder';
import ShippingReturns from './pages/services/ShippingReturns';
import PersonalShopper from './pages/services/PersonalShopper';
import Consultations from './pages/services/Consultations';
import Policies from './pages/services/Policies';

function App() {
  return (
    <div className="App">
      <ProductProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Shop categories */}
            <Route path="/shop" element={<Shop />} />
            <Route path="/skinsanctuary" element={<ShopCategory category={"D'Glow Rooms"} />} />
            <Route path="/accessories" element={<ShopCategory category={"Accessory Vault"} />} />
            <Route path="/fashionedits" element={<ShopCategory category={"Fashion Lounge"} />} />
            <Route path="/girlyspacedecor" element={<ShopCategory category={"Girly Heaven"} />} />

            {/* Product detail */}
            <Route path="/product/:productId" element={<Product />} />

            {/* Cart / Wishlist / Auth */}
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/sign-up" element={<Signup />} />
            <Route path="/search" element={<Search />} />

            {/* About + Services & utility pages */}
            <Route path="/aboutUs" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/track-order" element={<TrackOrder />} />
            <Route path="/shipping-returns" element={<ShippingReturns />} />
            <Route path="/personal-shopper" element={<PersonalShopper />} />
            <Route path="/consultations" element={<Consultations />} />
            <Route path="/policies" element={<Policies />} />

            {/* Contact */}
            <Route path="/contact-us" element={<ContactUs />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </ProductProvider>
    </div>
  );
}

export default App;

