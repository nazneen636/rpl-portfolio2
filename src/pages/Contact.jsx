import React from "react";
import PageTitle from "../components/common/PageTitle";
import ContactPart from "../components/ContactPart";

const Contact = () => {
  return (
    <div>
      <PageTitle text={"Contact"} />
      <div className="container">
        <ContactPart />
      </div>
    </div>
  );
};

export default Contact;
