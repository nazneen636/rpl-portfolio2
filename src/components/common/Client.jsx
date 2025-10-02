import React from "react";
import ClientCard from "./ClientCard";
import { Title } from "./Title";
const clientList = [
  {
    id: 1,
    Name: "Rose Valley",
    Position: "Graphics Designer",
    content:
      "Great Work! sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam.",
  },
  {
    id: 2,
    Name: "Jhon don",
    Position: "Graphics Designer",
    content:
      "Great Work! sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam.",
  },
  {
    id: 3,
    Name: "Jhon don",
    Position: "Graphics Designer",
    content:
      "Great Work! sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam.",
  },
];
const Client = () => {
  return (
    <div>
      <Title heading={"Testimonial"} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {clientList?.map((item) => (
          <div key={item.id}>
            {" "}
            <ClientCard
              name={item.Name}
              position={item.Position}
              content={item.content}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Client;
