import React from "react";
import { Title } from "../common/Title";

const educationList = [
  {
    id: 2,
    name: "M.A in Philosophy",
    Institute: "University of Dhaka",
    year: "February 2022",
    content: "Get access to over 20+ pages including a dashboard layout.",
  },
  {
    id: 1,
    name: "B.A in Philosophy",
    Institute: "University of Dhaka",
    year: "February 2022",
    content: "Get access to over 20+ pages including a dashboard layout.",
  },
];
const TrainingList = [
  {
    id: 1,
    name: "M.A in Philosophy",
    Institute: "University of Dhaka",
    year: "February 2022",
    content: "Get access to over 20+ pages including a dashboard layout.",
  },
  {
    id: 2,
    name: "B.A in Philosophy",
    Institute: "University of Dhaka",
    year: "February 2022",
    content: "Get access to over 20+ pages including a dashboard layout.",
  },
];
const ExperienceList = [
  {
    id: 1,
    name: "Intern Frontend Developer",
    Institute: "Apexify Technology",
    year: "February 2025",
    content: "Get access to over 20+ pages including a dashboard layout.",
  },
  {
    id: 2,
    name: "Junior Frontend Developer",
    Institute: "SM Technology",
    year: "February 2025",
    content: "Get access to over 20+ pages including a dashboard layout.",
  },
];
const Education = () => {
  return (
    <div>
      {" "}
      <Title
        heading={"Education, Training & Experience"}
        subHeading={
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, odit tenetur illum quia nobis ullam."
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-3 ">
        <div className="pr-5">
          <h1 className="text-2xl mb-8 font-semibold">Education </h1>
          <ol class="relative border-s border-gray-200 dark:border-gray-700">
            {educationList?.map((item) => (
              <li class="mb-10 ms-4">
                <div class="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-gray-900 dark:bg-gray-700"></div>
                <time class="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
                  {item.year}
                </time>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                  {item.name}
                </h3>

                <p class="mb-4 text-base font-normal text-gray-500 dark:text-gray-400 ">
                  {item.content}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div className="pr-5">
          <h1 className="text-2xl mb-8 font-semibold">Training </h1>
          <ol class="relative border-s border-gray-200 dark:border-gray-700">
            {TrainingList?.map((item) => (
              <li class="mb-10 ms-4">
                <div class="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-gray-900 dark:bg-gray-700"></div>
                <time class="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
                  {item.year}
                </time>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                  {item.name}
                </h3>
                <p class="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">
                  {item.content}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div className="pr-5">
          <h1 className="text-2xl mb-8 font-semibold">Job Experience </h1>
          <ol class="relative border-s border-gray-200 dark:border-gray-700">
            {ExperienceList?.map((item) => (
              <li class="mb-10 ms-4">
                <div class="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-gray-900 dark:bg-gray-700"></div>
                <time class="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
                  {item.year}
                </time>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                  {item.name}
                </h3>
                <p class="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">
                  {item.content}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default Education;
