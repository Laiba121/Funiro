import React from "react";

export default function ProductInfo({ product, maxLength = 30 }) {
  if (!product) return null;

  const truncateText = (text) => {
    if (!text) return "";
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  return (
    <div className="p-4 text-left">
      <h3 className="font-semibold text-xl text-gray-800">{product.name}</h3>

      <div className="text-gray-600 text-base mt-1">
        {truncateText(product.detail)}
      </div>

      <div className="text-lg font-semibold text-gray-900 mt-2">
        Rp {product.price?.toLocaleString() || "0"}
      </div>
    </div>
  );
}
