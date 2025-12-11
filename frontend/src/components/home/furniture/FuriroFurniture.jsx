import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import { Furniture_Text, Furniture_Images } from "../../../../utils/constants/text";

export default function FuriroFurniture() {
  const containerRef = useRef(null);
  const [offsetX, setOffsetX] = useState(0);
  const [width, setWidth] = useState(0);
  const speed = 40; // slower speed for smooth auto scroll

useEffect(() => {
  if (containerRef.current) {
    const single = containerRef.current.offsetWidth; // 👈 use actual rendered width
    setWidth(single);
  }
}, []);


  useAnimationFrame((t, delta) => {
    if (width === 0) return;
    setOffsetX((prev) => {
      let next = prev - (speed * delta) / 1000;
      if (next <= -width) next = 0;
      return next;
    });
  });

  

const collage = (
  <div
    ref={containerRef}
    className="grid grid-cols-13 gap-2 sm:gap-3 grid-rows-5 
               h-[300px] sm:h-[500px] lg:h-[650px] 
               min-w-[130vw] md:min-w-[120%] mr-1 md:mr-4"
  >
    <img src={Furniture_Images[2]} className="col-span-1 row-span-3 w-full h-full object-cover" alt="" />
    <img src={Furniture_Images[0]} className="col-span-4 row-span-3 mt-10 sm:mt-13 lg:mt-16 w-full h-33 sm:h-60 lg:h-80 object-cover" alt="" />
    <img src={Furniture_Images[4]} className="col-span-3 row-span-5 w-full h-45 sm:h-80 lg:h-100 self-center object-cover" alt="" />
    <img src={Furniture_Images[1]} className="col-span-3 row-span-3 w-full h-44 sm:h-68 lg:h-85 mt-12 sm:mt-17 lg:mt-22 object-cover" alt="" />
    <img src={Furniture_Images[8]} className="col-span-2 row-span-3 w-full h-55 sm:h-85 lg:h-107 object-cover" alt="" />
    <img src={Furniture_Images[5]} className="col-span-2 row-span-2 w-full h-full object-cover" alt="" />
    <img src={Furniture_Images[3]} className="col-span-3 row-span-2 w-full h-33 sm:h-40 lg:h-45 object-cover" alt="" />
    <img src={Furniture_Images[6]} className="col-span-2 row-span-2 w-full mt-11 h-28 sm:h-35 lg:h-49 object-cover" alt="" />
    <img src={Furniture_Images[7]} className="col-span-3 row-span-2 w-27 sm:w-35 md:w-40 lg:w-52 xl:w-60 mt-11 h-22 sm:h-28 lg:h-38 object-cover" alt="" />
  </div>
);



  return (
    <section className="py-8 sm:py-10 lg:py-16 bg-white text-center">
      <div className="mb-5 sm:mb-10">
        <p className="text-gray-500 text-xs sm:text-sm md:text-base">{Furniture_Text.description}</p>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mt-2">
          {Furniture_Text.title}
        </h2>
      </div>

      <div className="overflow-hidden relative max-w-full">
        <motion.div
          ref={containerRef}
          className="flex will-change-transform"
          style={{ x: offsetX }}
        >
          {collage}
          {collage}
        </motion.div>
      </div>
    </section>
  );
}
