import React, { useState } from "react";
import RoomText from "./RoomText";
import RoomSlider from "./RoomSlider";
import RoomBullets from "./RoomBullets";

export default function RoomInspiration() {
  const [current, setCurrent] = useState(0);

  const goTo = (i) => setCurrent(i);

  return (
    <section className="bg-amber-50 pl-8 md:pl-12 xl:pl-20 py-10">
      <div className="flex flex-col sm:flex-row items-center gap-8 2xl:gap-10 lg:h-[600px]">
        {/* Left */}
        <RoomText />

        {/* Right */}
       <div className="relative w-full">
  <RoomSlider current={current} setCurrent={setCurrent} />
  <RoomBullets current={current} goTo={goTo} />
</div>

      </div>
    </section>
  );
}
