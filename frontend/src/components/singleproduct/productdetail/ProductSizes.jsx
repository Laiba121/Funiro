import React from "react";

export default function ProductSizes({ sizes }) {
  return (
    <div className="mt-6">
      <h3 className="text-sm font-semibold text-gray-400">Size</h3>
      <div className="flex gap-3 mt-4">
        {sizes.map((size) => (
          <button
            key={size}
            className="px-3 py-1 text-sm bg-[#F9F1E7] hover:cursor-pointer text-gray-800 hover:bg-yellow-600 hover:text-white rounded-md"
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
