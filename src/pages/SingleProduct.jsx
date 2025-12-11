import React from "react";
import TopBanner from "../components/singleproduct/TopBanner";
import ProductDetail from "../components/singleproduct/productdetail/ProductDetail";
import Description from "../components/singleproduct/Description";
import RelatedProducts from "../components/home/products/OurProducts";

export default function SingleProduct() {
  return (
    <div>
       <TopBanner />
       <ProductDetail />
       <Description />
       <RelatedProducts />
    </div>
  );
}
