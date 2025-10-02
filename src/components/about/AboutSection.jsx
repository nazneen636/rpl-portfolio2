import React from "react";
import about from "../../../public/about-img.jpg";
import { Title } from "../common/Title";
const AboutSection = () => {
  return (
    <div>
      {" "}
      <Title
        heading={"About Me"}
        subHeading={
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam."
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <img src={about} alt="" className="h-[400px] w-full" />
        <div className=" col-span-2">
          <p className="opacity-80 text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero
            neque vel temporibus facilis rerum inventore pariatur, laudantium
            aliquid dolorem. Tempora error quos ducimus veniam, ratione
            doloremque voluptate optio cupiditate cumque tempore hic iste
            voluptatem, excepturi ut? Dolor doloremque praesentium atque
            exercitationem velit reprehenderit tempora ut itaque facilis ipsum
            vitae quasi, vel temporibus quibusdam. Fugiat odio distinctio beatae
            sit nisi deleniti blanditiis voluptas debitis possimus, quia sed,
            perferendis, rem aliquid adipisci. Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Libero neque vel temporibus facilis
            rerum inventore pariatur, laudantium aliquid dolorem. Tempora error
            quos ducimus veniam, ratione doloremque voluptate optio cupiditate
            cumque tempore hic iste voluptatem, excepturi ut? Dolor doloremque
            praesentium atque
          </p>{" "}
          <a
            className="bg-black text-xl font-semibold py-3 mt-10 px-7 inline-block rounded-md text-white"
            href="/Rima Resume.pdf"
            download={"rima_cv.pdf"}
          >
            Download CV
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
