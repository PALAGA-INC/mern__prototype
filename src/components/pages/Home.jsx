import React from "react";
import Banner from "../utility/Banner";
import Navbar from "../utility/Navbar";
import CardCarousel from '../utility/CardCarousel'
import ExtraContent from "../utility/ExtraContent";

const Home = _ => {



  return (
    <div>
      <Navbar />
      <Banner />
      <CardCarousel/>
      <ExtraContent />
    </div>
  );
};

export default Home;
