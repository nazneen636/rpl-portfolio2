import React from "react";
import PageTitle from "../components/common/PageTitle";
import Education from "../components/portfolio/Education";
import ServicePart from "../components/common/ServicePart";
import Biography from "../components/portfolio/Biography";
import Projects from "../components/portfolio/Projects";

const Porfolio = () => {
  return (
    <div>
      <PageTitle text={"My Portfolio"} />
      <div className="container">
        <Biography />
        <Education />
        <ServicePart />
        <Projects />
      </div>
    </div>
  );
};

export default Porfolio;
