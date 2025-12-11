import React from "react";
import { Inspiration } from "../../../../utils/constants/text";

export default function RoomBullets({ current, goTo }) {
  return (
    <div
      className="
        flex justify-center mt-4
        md:absolute md:bottom-7 md:right-15 lg:md:right-75 xl:md:right-105 md:mt-0
      "
    >
      <div className="flex gap-4">
        {Inspiration.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`flex items-center justify-center w-6 h-6 rounded-full transition 
              ${i === current ? "border-2 border-[#B88E2F]" : ""}`}
          >
            <span
              className={`w-3 h-3 rounded-full transition 
                ${i === current ? "bg-[#B88E2F]" : "bg-gray-300"}`}
            ></span>
          </button>
        ))}
      </div>
    </div>
  );
}

