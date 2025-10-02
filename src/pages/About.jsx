import React from "react";
import PageTitle from "../components/common/PageTitle";
import SOne from "../components/about/AboutSection";
import Client from "../components/common/Client";
import Skill from "../components/common/Skill";

const About = () => {
  return (
    <div>
      <PageTitle text={"About Page"} />
      <div className="container">
        <SOne />
        <Client />
      </div>
      <Skill />
    </div>
  );
};

export default About;
