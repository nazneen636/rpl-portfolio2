import React from "react";
import { Link } from "react-router";

const Btn = ({ btnText, className }) => {
  return (
    <Link
      className={`px-6 py-2 rounded-md text-lg font-medium text-white bg-black ${className}`}
    >
      {btnText}
    </Link>
  );
};

export default Btn;
