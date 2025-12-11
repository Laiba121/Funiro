import React from "react";
import { FiArrowRight } from "react-icons/fi";
import ArrowButton from "../../ui/ArrowButton";

export default function RoomSlide({ item, index, isActive, slideWidth, baseHeight, activeHeight }) {
  return (
    <div
      className="relative overflow-hidden shadow rounded"
      style={{
        width: `${slideWidth}px`,
        height: `${isActive ? activeHeight : baseHeight}px`,
        flex: "0 0 auto",
      }}
    >
      <img
        src={item.image}
        alt={item.title || `Room ${index + 1}`}
        className="w-full h-full object-cover"
      />

      {isActive && (
        <div className="absolute bottom-0 left-0 flex items-center">
          {/* Text */}
          <div className="max-w-[80%]  ml-5 mb-5 p-6 bg-white/80">
            <p className="text-md text-gray-500">
              0{index + 1} — {item.title}
            </p>
            <p className="text-2xl font-semibold text-gray-900">
              {item.description}
            </p>
          </div>

          {/* Arrow Button */}
          <ArrowButton
            onClick={() => console.log("Slide action")}
            icon={FiArrowRight}
            bg="bg-yellow-600"
            color="text-white"
            className="shadow-lg hover:cursor-pointer flex-shrink-0 mt-10"
          />
        </div>
      )}
    </div>
  );
}
