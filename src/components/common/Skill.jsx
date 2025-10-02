import React from "react";
import Marquee from "react-fast-marquee";
import { Title } from "./Title";
const skillList = [
  {
    id: 1,
    label: "HTML",
  },
  {
    id: 2,
    label: "CSS",
  },
  {
    id: 3,
    label: "JavaScript",
  },
  {
    id: 4,
    label: "React",
  },
  {
    id: 5,
    label: "HTML",
  },
  {
    id: 6,
    label: "CSS",
  },
  {
    id: 7,
    label: "JavaScript",
  },
  {
    id: 8,
    label: "React",
  },
  {
    id: 9,
    label: "HTML",
  },
  {
    id: 10,
    label: "CSS",
  },
  {
    id: 11,
    label: "JavaScript",
  },
  {
    id: 12,
    label: "React",
  },
];
const Skill = () => {
  return (
    <div className="">
      <Title
        heading={"Skills"}
        subHeading={
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam."
        }
      />
      <Marquee>
        {skillList?.map((item) => (
          <div
            key={item.id}
            className="py-4 text-lg font-medium px-5 rounded-md bg-black text-white mx-5"
          >
            {item.label}
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default Skill;
