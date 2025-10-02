import React from "react";
import Hero from "../components/home/Hero";
import Mission from "../components/home/Mission";
import ServicePart from "../components/common/ServicePart";
import Client from "../components/common/Client";

const Home = () => {
  return (
    <div>
      <Hero />
      <div className="container">
        <Mission />
        <ServicePart />
        <Client />
      </div>
    </div>
  );
};

export default Home;
