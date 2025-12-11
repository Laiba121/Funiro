import React from "react";
import { useDispatch } from "react-redux"; 
import { addToCart } from "../../../store/slices/cartSlice";
import { useNavigate } from "react-router-dom"; 

import ActionButton from "../../ui/ActionButton";
import { AppIcons } from "../../ui/AppIcons";

export default function ProductOverlay({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

const handleAddToCart = () => {
  dispatch(
    addToCart({
      id: product._id,      
      name: product.name,
      price: product.price,
      mainimage: product.mainimage || product.images?.[0]?.url || "",
      quantity: 1,
    })
  );
};



const handleShowDetail = () => {
  const slug = product.name.toLowerCase().replace(/\s+/g, "-");
  navigate(`/product/${slug}`, { state: { product } });
};


  return (
    <div className="lg:absolute inset-0 lg:bg-stone-900/70 lg:text-white lg:opacity-0 lg:group-hover:opacity-100 transition-opacity flex flex-col lg:justify-center py-5 border-t-1 lg:border-none items-center text-sm space-y-3 z-10">

      <ActionButton
        label="Show Detail"
        onClick={handleShowDetail} 
        className="lg:bg-white bg-yellow-500 text-white lg:text-yellow-500 px-12 py-2 hover:bg-yellow-700 hover:cursor-pointer"
      />

      <ActionButton
        label="Add to Cart"
        onClick={handleAddToCart}
        className="lg:bg-white bg-yellow-500 text-white lg:text-yellow-500 px-12 py-2 hover:bg-yellow-700 hover:cursor-pointer"
      />

      <div className="flex gap-4">
        <span className="flex items-center gap-1 cursor-pointer hover:text-yellow-400">
          <AppIcons.Share /> Share
        </span>
        <span className="flex items-center gap-1 cursor-pointer hover:text-yellow-400">
          <AppIcons.Compare /> Compare
        </span>
        <span className="flex items-center gap-1 cursor-pointer hover:text-yellow-400">
          <AppIcons.Heart /> Like
        </span>
      </div>
    </div>
  );
}
