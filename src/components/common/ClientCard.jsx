import React from "react";
import client from "../../../public/client.jpg";
import { FaStar } from "react-icons/fa";
const ClientCard = ({ img, name, position, content }) => {
  return (
    <div class="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
      <div class="flex justify-end px-4 pt-4"></div>
      <div class="flex flex-col items-center pb-10">
        <img
          class="w-24 h-24 mb-3 rounded-full shadow-lg"
          src={img || client}
          alt={name}
        />
        <p class="mb-3 text-center font-normal text-gray-700 dark:text-gray-400">
          "{content}"
        </p>
        <div className="flex items-center justify-center gap-2 mb-4 text-orange-400">
          {[...new Array(5)].map((_) => (
            <FaStar />
          ))}
        </div>
        <h5 class="mb-1 text-xl font-medium text-gray-900 dark:text-white">
          {name}
        </h5>
        <span class="text-sm text-gray-500 dark:text-gray-400">{position}</span>
      </div>
    </div>
  );
};

export default ClientCard;
