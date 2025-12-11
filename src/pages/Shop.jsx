import React from "react";
import Banner from "../components/shop/Banner";
import AllProducts from "../components/shop/products/AllProducts";
import Features from "../components/shop/Features";

export default function Home() {
    return (
        <div>
            <Banner />
             <AllProducts />
             <Features />
        </div>
    );
}