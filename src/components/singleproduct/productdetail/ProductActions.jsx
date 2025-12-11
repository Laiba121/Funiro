import React from "react";
import ActionButton from "../../ui/ActionButton";

export default function ProductActions({ quantity, setQuantity, onAddToCart }) {
  return (
    <div className="flex items-center justify-between gap-2 lg:gap-5 mt-8">
      <div className="flex items-center border border-gray-400 flex-1 rounded-md">
        <button
          className="px-3 py-3"
          onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
        >
          -
        </button>
        <span className="px-4">{quantity}</span>
        <button className="px-3 py-3" onClick={() => setQuantity((prev) => prev + 1)}>
          +
        </button>
      </div>

      <ActionButton
        label="Add to Cart"
        onClick={onAddToCart}
        className="lg:bg-white border flex-1 lg:flex-2 text-sm hover:bg-yellow-500 hover:text-white rounded-xl px-12 py-3 hover:cursor-pointer"
      />
      <ActionButton
        label="+ Compare"
        className="lg:bg-white border flex-1 lg:flex-2 text-sm hover:bg-yellow-500 hover:text-white rounded-xl px-12 py-3 hover:cursor-pointer"
      />
    </div>
  );
}
