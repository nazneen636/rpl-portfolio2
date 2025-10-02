import React from "react";
import Nav from "./Nav";
import { Outlet } from "react-router";
import Footer from "./Footer";

const Root = () => {
  return (
    <div className="relative px-5 md:px-0">
      <div className="fixed z-50 w-full left-0 top-0 ">
        <Nav />
      </div>
      <Outlet />
      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
};

export default Root;
