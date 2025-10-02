import React from "react";

export const Title = ({
  heading = "Heading here",
  subHeading = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam.",
}) => {
  return (
    <div className="flex items-center justify-center flex-col gap-3 pt-20 pb-10">
      <h1 className="text-5xl">{heading}</h1>
      <p className="text-base opacity-80 max-w-[500px] text-center">
        {subHeading}
      </p>
    </div>
  );
};
