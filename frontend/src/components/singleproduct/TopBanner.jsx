import React from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { AppIcons } from "../../components/ui/AppIcons";

export default function TopBanner() {
  const { id } = useParams(); 
  const location = useLocation();
  const product = location.state?.product;

  return (
    <div className="flex items-center px-6 md:px-6 lg:px-10 xl:px-26 py-6 bg-[#F9F1E7] text-sm text-gray-500">

      <Link to="/" className="hover:text-black">
        Home
      </Link>
      <div className="mx-5 text-black">
        <AppIcons.Arrow />
      </div>

      <Link to="/shop" className="hover:text-black">
        Shop
      </Link>
      <div className="mx-5 text-black">
        <AppIcons.Arrow />
      </div>

      {/* Product name with left border */}
      <div className="pl-6 p-2 border-l-2 border-gray-400">
        <span className="text-black font-medium">
          {product?.name || id || "Product"}
        </span>
      </div>
    </div>
  );
}
