import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JewelNavbar from './Component/Jewel';
import Home from './Component/Home';
import Bangle from './Component/Bangle';
import ChainCarousel from './Component/ChainCarousel';
import Earring from './Component/Earring';
import AnkletCarousel from './Component/AnkletCarousel';
import BuyNow from './Component/BuyNow';
import FAQ from './Component/FAQ';
import CreateAccount from './Component/CreateAccount';
import SignIn from './Component/SignIn';
import ContactUs from './Component/ContactUs';
import Footer from './Component/Footer';

function App() {
  return (
    <Router>
      <JewelNavbar />
      <Routes>
        <Route path="/" element={<Home />} /> {/* ✅ Home */}
        <Route path="/bangle" element={<Bangle />} />
        <Route path="/chain" element={<ChainCarousel />} />
        <Route path="/earrings" element={<Earring />} />
        <Route path="/anklets" element={<AnkletCarousel />} />
        <Route path="/buy" element={<BuyNow />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/create" element={<CreateAccount />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
      <Footer /> {/* ✅ Always shown */}
    </Router>
  );
}

export default App;