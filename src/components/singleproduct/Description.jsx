import React, { useState } from "react";
import { Description } from "../../../utils/constants/text";

export default function ProductDetails() {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="py-10 border-t pb-15 border-gray-300 ">
      {/* Tabs */}
      <div className="flex justify-center space-x-8 mb-4">
        <button
          className={`pb-3 text-lg font-medium ${
            activeTab === "description"
              ? " text-black"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("description")}
        >
          {Description.title1}
        </button>
        <button
          className={`pb-3 text-lg font-medium ${
            activeTab === "info"
              ? " text-black"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("info")}
        >
         {Description.title2}
        </button>
        <button
          className={`pb-3 text-lg font-medium ${
            activeTab === "reviews"
              ? " text-black"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("reviews")}
        >
          {Description.title3}
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "description" && (
        <div className="max-w-5xl mx-auto text-center md:text-left">
          <p className="text-gray-500 mb-6">
            {Description.para1}
          </p>
          <p className="text-gray-500 mb-10">
          {Description.para2}
          </p>

         {/* Images */}
<div className="flex gap-6">
  <div className="bg-[#F9F1E7] p-4 rounded-lg">
    <img 
      src={Description.Image1} 
      alt="Image 1" 
      className="w-full h-auto"
    />
  </div>
  <div className="bg-[#F9F1E7] p-4 rounded-lg">
    <img 
      src={Description.Image2} 
      alt="Image 2" 
      className="w-full h-auto"
    />
  </div>
</div>
</div>

      )}

      {/* Additional Info */}
      {activeTab === "info" && (
        <div className="max-w-4xl mx-auto text-gray-600 text-center md:text-left">
        </div>
      )}

      {/* Reviews */}
      {activeTab === "reviews" && (
        <div className="max-w-4xl mx-auto text-gray-600 text-center md:text-left">
        </div>
      )}
    </div>
  );
}
