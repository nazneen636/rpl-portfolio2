import React from "react";
import project1 from "../../../public/p-1.jpg";
import project2 from "../../../public/p-2.jpg";
import project3 from "../../../public/p-3.jpg";
import Card from "../common/Card";
import { Title } from "../common/Title";
const projectList = [
  {
    id: 1,
    name: "E-commerce website",
    description:
      "Get access to over 20+ pages Get access to over 20+ pages including a dashboard layout. including a dashboard layout.",
    img: project1,
  },
  {
    id: 2,
    name: "E-commerce website",
    description:
      "Get access to over 20+ pages Get access to over 20+ pages including a dashboard layout. including a dashboard layout.",
    img: project2,
  },
  {
    id: 3,
    name: "E-commerce website",
    description:
      "Get access to over 20+ pages Get access to over 20+ pages including a dashboard layout. including a dashboard layout.",
    img: project3,
  },
  {
    id: 4,
    name: "E-commerce website",
    description:
      "Get access to over 20+ pages Get access to over 20+ pages including a dashboard layout. including a dashboard layout.",
    img: project1,
  },
  {
    id: 5,
    name: "E-commerce website",
    description:
      "Get access to over 20+ pages Get access to over 20+ pages including a dashboard layout. including a dashboard layout.",
    img: project2,
  },
  {
    id: 6,
    name: "E-commerce website",
    description:
      "Get access to over 20+ pages Get access to over 20+ pages including a dashboard layout. including a dashboard layout.",
    img: project3,
  },
];
const Projects = () => {
  return (
    <div>
      {" "}
      <Title
        heading={"My Projects"}
        subHeading={
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam."
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {projectList?.map((item) => (
          <div key={item.id} className="">
            <Card
              content={item.description}
              title={item.name}
              img={item.img}
              showBtn={true}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
