import React from 'react';
import { Browse_Categories } from "../../../utils/constants/text";
import { Browse_Text } from "../../../utils/constants/text";

export default function BrowseRange() {
  return (
    <section className="px-6 lg:px-8 py-7 md:py-10 xl:py-16 text-center bg-white">
      <div className="mb-5 md:mb-7 lg:mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">{Browse_Text.title}</h2>
        <p className="text-gray-500 text-xs sm:text-sm md:text-base mt-1 md:mt-2">
          {Browse_Text.description}
        </p>
      </div>

      <div className="flex justify-center gap-6 flex-wrap">
        {Browse_Categories.map((category, index) => (
          <div key={index} className="w-full sm:w-[180px] md:w-[220px] lg:w-[300px] xl:w-[381px] flex flex-col items-center">
            <img
              src={category.image}
              alt={category.title}
              className="rounded-lg w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[480px] object-cover shadow-md"
            />
            <h3 className="mt-4 text-base md:text-lg font-semibold text-gray-800">
              {category.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
