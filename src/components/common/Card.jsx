import React from "react";
import Btn from "./Btn";
import { SiCssdesignawards } from "react-icons/si";

const Card = ({ title, img = "", content, icon = false, showBtn = false }) => {
  return (
    <div>
      <div class="w-full overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <a href="#">
          <img class="rounded-t-lg" src={img} alt="" />
        </a>
        <div class="p-5">
          <div className="flex gap-4">
            {icon && (
              <div className="h-8 w-8 rounded-full bg-black text-white flex items-center justify-center">
                <SiCssdesignawards />
              </div>
            )}
            <a href="#">
              <h5 class="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                {title}
              </h5>
            </a>
          </div>
          <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            {content}
          </p>
          <div className="mt-4">{showBtn && <Btn btnText={"Live Link"} />}</div>
        </div>
      </div>
    </div>
  );
};

export default Card;
