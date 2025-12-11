import React from "react";
import ActionButton from "../../ui/ActionButton";
import { Inspiration_Text } from "../../../../utils/constants/text";

export default function RoomText() {
  return (
    <div className="flex flex-col justify-center items-start w-full lg:w-[600px] h-full">
      <h2 className="text-2xl xl:text-3xl 2xl:text-5xl font-bold text-gray-900">
        {Inspiration_Text.title}
      </h2>
      <p className="text-md text-sm xl:text-base text-gray-700 mt-4">
        {Inspiration_Text.description}
      </p>
      <ActionButton
        label="Explore More"
        className="mt-6 bg-yellow-600 text-white text-sm px-6 py-3 font-semibold shadow hover:bg-yellow-700 hover:cursor-pointer"
      />
    </div>
  );
}

