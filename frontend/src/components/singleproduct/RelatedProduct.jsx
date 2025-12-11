import React, { useState } from "react";
import ProductCard from "../home/products/ProductCard";
import { Related_Text, Products } from "../../../utils/constants/text";
import ActionButton from "../ui/ActionButton";
import { useNavigate } from "react-router-dom";

export default function OurProducts() {
  const navigate = useNavigate();

  const handleShowMore = () => {
    navigate("/shop");
  };

  return (
    <section className="px-6 md:px-7 lg:px-11 xl:px-14 2xl:px-20 pb-8 lg:pb-10 text-center border-gray-300 bg-white border-t-1 pt-10">
      <div className="mb-5 md:mb-6 lg:mb-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">{Related_Text.title}</h2>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {Products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>

      <div className="mt-6">
        <ActionButton
          label="Show More"
           onClick={handleShowMore}
          className="border border-yellow-600 hover:cursor-pointer text-yellow-600 px-16 py-2 hover:bg-yellow-800 hover:text-white"
        />
      </div>
    </section>
  );
}
