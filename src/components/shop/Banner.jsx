import React from "react";
import shopBanner from "/images/shop.jpg";
import { Shop_Banner } from "../../../utils/constants/text";

export default function Banner() {
  return (
      <section className="relative h-[316px] flex justify-center items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center blur-xs scale-110"
          style={{
            backgroundImage: `url(${shopBanner})`,
          }}
        ></div>
        <div className="relative z-10 text-center">
          <h2 className="text-3xl font-bold text-black">{Shop_Banner.title}</h2>
          <p className="mt-2 text-gray-700 font-medium">
            {Shop_Banner.description}
          </p>
        </div>
      </section>
  );
}
