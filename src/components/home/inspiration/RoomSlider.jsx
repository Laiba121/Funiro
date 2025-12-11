import React, { useRef, useEffect, useState } from "react";
import { FiArrowRight, FiArrowLeft } from "react-icons/fi"; 
import { Inspiration } from "../../../../utils/constants/text";
import RoomSlide from "./RoomSlide";
import ArrowButton from "../../ui/ArrowButton";

export default function RoomSlider({ current, setCurrent }) {
  const viewportRef = useRef(null);
  const [viewportWidth, setViewportWidth] = useState(900);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const GAP = 24;

 const VISIBLE = screenWidth < 770 ? 1 : screenWidth < 1024 ? 1.5 : screenWidth < 1280 ? 2 : 2.15;

  const baseHeight = screenWidth < 640 ? 260 : screenWidth < 1024 ? 490 : 486;
  const activeHeight = screenWidth < 640 ? 400 : screenWidth < 1024 ? 590 : 582;

  useEffect(() => {
    const measure = () => {
      setViewportWidth(viewportRef.current?.clientWidth || 900);
      setScreenWidth(window.innerWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const slideWidth = Math.floor(
    (viewportWidth - GAP * Math.floor(VISIBLE)) / VISIBLE
  );

  const offset = current * (slideWidth + GAP);

  const next = () => setCurrent((c) => (c + 1) % Inspiration.length);
  const previous = () =>
    setCurrent((c) => (c - 1 + Inspiration.length) % Inspiration.length);

  return (
    <div className="flex flex-col items-center w-full sm:w-[430px] md:w-[525px] lg:w-[810px] xl:w-[990px]">
      <div className="relative w-full">
        {/* Left Arrow */}
        <ArrowButton
          onClick={previous}
          icon={FiArrowLeft}
          bg="bg-white"
          color="text-yellow-600"
          className="absolute left-0 sm:left-0 top-1/2 -translate-y-1/2 z-20 rounded-full hover:cursor-pointer hover:text-white"
        />

        {/* Right Arrow */}
        <ArrowButton
          onClick={next}
          icon={FiArrowRight}
          bg="bg-white"
          color="text-yellow-600"
          className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 z-20 rounded-full hover:cursor-pointer hover:text-white"
        />

        {/* Slides Viewport */}
        <div ref={viewportRef} className="relative overflow-hidden w-full">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              gap: `${GAP}px`,
              transform: `translateX(-${offset}px)`,
            }}
          >
            {Inspiration.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0"
                style={{ width: `${slideWidth}px` }}
              >
                <RoomSlide
                  item={item}
                  index={index}
                  isActive={index === current}
                  slideWidth={slideWidth}
                  baseHeight={baseHeight}
                  activeHeight={activeHeight}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
