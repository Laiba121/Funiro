import React from "react";

export default function ProductColors({ colors }) {
  return (
    <div className="mt-7">
      <h3 className="text-sm font-semibold text-gray-400">Color</h3>
      <div className="flex gap-3 mt-4">
        {colors.map((color, idx) => (
          <div
            key={idx}
            className="w-6 h-6 rounded-full cursor-pointer border border-gray-300"
            style={{ backgroundColor: color }}
          ></div>
        ))}
      </div>
    </div>
  );
}
