import React from "react";

const PageTitle = ({ text }) => {
  return (
    <div className="pb-20 pt-36 relative bg-[url(/testimonials-bg.jpg)] bg-black text-white bg-no-repeat bg-center bg-cover">
      <div className="absolute bg-[#000000bb] left-0 top-0 w-full h-full"></div>
      <h1 className="relative z-10 container text-7xl font-bold">{text}</h1>
    </div>
  );
};

export default PageTitle;
