import React from "react";
import ProductInfo from "./ProductInfo";
import ProductOverlay from "./ProductOverlay"; // overlay component

export default function ProductCard({ product }) {
  if (!product) return null;

  return (
    <div className="group relative bg-gray-50 w-full sm:w-[268px] md:w-[224px] lg:w-[219px] xl:w-[270px] 2xl:w-[310px] overflow-hidden">
      
      {product.discount && (
        <span className="absolute top-3 right-3 bg-red-400 text-white text-sm pl-2 pr-1 py-3 rounded-full z-20">
          -{product.discount}%
        </span>
      )}

      {product.isNew && (
        <span className="absolute top-3 left-3 bg-teal-500 text-white text-sm px-2 py-3 rounded-full z-20">
          New
        </span>
      )}

      <div className="relative w-full h-80 bg-gray-200 overflow-hidden">
        <img
          src={
            product.images && product.images.length > 0
              ? `${import.meta.env.VITE_API_BASE_URL}/${product.images[0].url || product.images[0]}`
              : "/fallback.png"
          }
          alt={product.name || "Product"}
          className="w-full h-full object-cover"
        />

       
      </div>
        <ProductOverlay product={product} />
      <ProductInfo product={product} />
    </div>
  );
}
