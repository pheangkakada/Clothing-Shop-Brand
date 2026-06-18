import React from "react";
import NavigationBar from "../Componets/HomePageComponents/NavigationBar.jsx";
import HomePage from "../Componets/HomePageComponents/HomePage.jsx";
import BestSales from "../Componets/HomePageComponents/BestSales.jsx";
import BestExplore from "../Componets/HomePageComponents/BestExplore.jsx";
import PromotionBanner from "../Componets/HomePageComponents/PromotionBanner.jsx";
import OurService from "../Componets/HomePageComponents/OurService.jsx";
import ModelStand from "../Componets/HomePageComponents/ModelStand.jsx";
import ContactUs from "../Componets/HomePageComponents/ContactUs.jsx";


const HomePageApp = () => {
  return (
    <div>
      <NavigationBar />
      <HomePage />
      <ModelStand />
      <BestSales />
      <BestExplore />
      <PromotionBanner />
      <OurService />
      <ContactUs />
    </div>
  );
};

export default HomePageApp;
