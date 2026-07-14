import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navigation from "./Component/NavigationBar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Payment from "./pages/Payment";
import LoginPage from "./Component/Loginpage";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Footer from "./pages/Footer";
import FAQ from "./pages/FAQ";

function App() {
  return (
    <BrowserRouter>
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/loginPage" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;