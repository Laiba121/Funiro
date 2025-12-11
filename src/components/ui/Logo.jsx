import React from "react";

export default function Logo({ src, title }) {
  return (
    <div className="flex items-center">
      <img src={src} alt="logo" className="w-10 md:w-13 lg:w-15 object-contain" />
      <h1
        className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-800"
        style={{ fontFamily: "Montserrat, sans-serif" }}
      >
        {title}
      </h1>
    </div>
  );
}
