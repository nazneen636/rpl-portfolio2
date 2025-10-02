import React from "react";
import { Title } from "../common/Title";
import mission from "../../../public/mission.jpg";

const Mission = () => {
  return (
    <div>
      <Title
        heading={"Mission & Vission"}
        subHeading={
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam."
        }
      />

      <div className="grid grid-cols-3 gap-6">
        <p className="first-letter:text-4xl first-letter:text-black first-letter:font-semibold text-base opacity-80 text-justify">
          Mission ipsum, dolor sit amet consectetur adipisicing elit. Ab
          corporis facilis esse? Itaque eaque excepturi sit perspiciatis
          blanditiis fuga quo ullam ipsum dolore repellat nemo praesentium
          nesciunt expedita quidem obcaecati nam, laudantium veritatis, maxime,
          consequatur delectus voluptas fugiat? Asperiores quisquam sit error
          rerum blanditiis, maiores ullam. Perferendis, sed cupiditate labore
          aut rerum mollitia aspernatur debitis est fuga ullam, inventore
          dignissimos?
        </p>
        <img src={mission} alt="" />
        <p className="first-letter:text-4xl first-letter:text-black first-letter:font-semibold text-base opacity-80 text-justify">
          vision ipsum, dolor sit amet consectetur adipisicing elit. Ab corporis
          facilis esse? Itaque eaque excepturi sit perspiciatis blanditiis fuga
          quo ullam ipsum dolore repellat nemo praesentium nesciunt expedita
          quidem obcaecati nam, laudantium veritatis, maxime, consequatur
          delectus voluptas fugiat? Asperiores quisquam sit error rerum
          blanditiis, maiores ullam. Perferendis, sed cupiditate labore aut
          rerum mollitia aspernatur debitis est fuga ullam, inventore
          dignissimos?
        </p>
      </div>
    </div>
  );
};

export default Mission;
