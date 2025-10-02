import React from "react";

const Hero = () => {
  return (
    <div className="bg-[url(/home-banner-bg.jpg)] bg-no-repeat  bg-cover h-screen  text-white relative">
      <div className="container">
        <div className="absolute w-full h-full left-0 top-0 bg-[#000000b8]"></div>
        <div className="relative z-10 pt-60  flex flex-col gap-4 max-w-[600px]">
          <h1 className="text-6xl  "> Hi! I am Nazneen.</h1>
          <h3 className="text-xl">
            {" "}
            A Professional MERN Stack Developer creating responsive user
            friendly website
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Hero;
