import React from "react";
import { AppIcons } from "../../ui/AppIcons";

export default function ProductInfo({ name, price, reviews, detail }) {

  const renderStars = () => {
    return Array.from({ length: 5 }).map((_, i) => (
      <AppIcons.FullStar key={i} className="text-yellow-500" />
    ));
  };

  return (
    <>
      <h1 className="text-3xl lg:text-4xl mt-2 font-semibold">{name}</h1>
      <p className="text-base lg:text-lg font-semibold mt-2 text-gray-400">
        Rs. {price.toLocaleString()}
      </p>

      <div className="flex items-center gap-3 mt-5">
        <div className="flex items-center text-xl">{renderStars()}</div>
        <span className="text-gray-400 text-xs border-l p-1 pl-5 font-bold">
          {reviews} Customer Review
        </span>
      </div>

      <p className="mt-6 text-sm w-full lg:w-[410px]">{detail}</p>
    </>
  );
}
