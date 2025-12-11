import React from "react";
import HeroBanner from "../components/home/HeroBanner";
import BrowseRange from "../components/home/BrowseRange";
import Products from "../components/home/products/OurProducts";
import RoomInspiration from "../components/home/inspiration/RoomInspiration";
import Furnitures from "../components/home/furniture/FuriroFurniture";

export default function Home() {
    return (
        <div>
            <HeroBanner />
              <BrowseRange />
              <Products />
              <RoomInspiration />
               <Furnitures />
        </div>
    );
}
