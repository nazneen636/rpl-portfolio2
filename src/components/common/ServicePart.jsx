import React from "react";
import { Title } from "./Title";
import ServiceCard from "./Card";
const serviceList = [
  {
    id: 1,
    title: "Web Design",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam.",
  },
  {
    id: 2,
    title: "Web Design",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam.",
  },
  {
    id: 3,
    title: "Web Design",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam.",
  },
  {
    id: 4,
    title: "Web Design",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam.",
  },
  {
    id: 5,
    title: "Web Design",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam.",
  },
  {
    id: 6,
    title: "Web Design",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam.",
  },
];
const ServicePart = () => {
  return (
    <div>
      <Title
        heading={"Service List"}
        subHeading={
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam."
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {serviceList?.map((item) => (
          <div key={item.id} className="">
            <ServiceCard
              icon={true}
              title={item.title}
              content={item.content}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicePart;
