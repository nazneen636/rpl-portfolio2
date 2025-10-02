import React from "react";
import PageTitle from "../components/common/PageTitle";
import ServicePart from "../components/common/ServicePart";
import Client from "../components/common/Client";

const Service = () => {
  return (
    <div>
      <PageTitle text={"Service"} />
      <div className="container">
        <ServicePart />
        <Client />
      </div>
    </div>
  );
};

export default Service;
