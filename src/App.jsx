
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Component/Navbar";
import Banner from "./Component/Banner";
import Slides from "./Component/Slides";
import ImpactDashboard from "./Component/ImpactDashboard";
import HowItWorks from "./Component/HowItWorks";
import Footer from "./Component/Footer";

import Login from "./Pages/Login";

// Home page
const Home = () => {
  return (
    <>
      <Banner />
      <Slides />
      <ImpactDashboard />
      <HowItWorks />
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
      </Routes>

    </BrowserRouter>
  );
};

export default App;
