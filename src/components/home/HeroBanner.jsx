import React from "react";
import ActionButton from "../ui/ActionButton";
import { HERO_BANNER_TEXT } from "../../../utils/constants/text";

export default function HeroBanner() {
    return (
        <section
            className="relative bg-cover bg-center h-[80vh] lg:h-[90vh] flex items-center"
            style={{
                backgroundImage: "url('/images/home-bg.jpg')",
            }}
        >
            <div className="absolute inset-0"></div>

            <div className="relative max-w-6xl mx-auto flex justify-end w-4xl px-8">
                <div className="bg-orange-100 p-6 md:p-8 lg:p-10 rounded-lg max-w-md shadow">
                    <p className="text-sm font-semibold tracking-widest text-gray-600">
                        {HERO_BANNER_TEXT.badge}
                    </p>
                    <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-yellow-700 leading-snug mt-1 sm:mt-2 whitespace-pre-line">
                        {HERO_BANNER_TEXT.title}
                    </h2>
                    <p className="text-gray-700 text-xs sm:text-sm lg:text-base mt-2 sm:mt-4">
                        {HERO_BANNER_TEXT.description}
                    </p>

                     <ActionButton
                            label="Buy Now"
                            className="mt-4 sm:mt-6 bg-yellow-600 text-xs md:text-sm text-white px-8 md:px-10 lg:px-13 py-2 md:py-3 lg:py-4 font-semibold shadow hover:bg-yellow-700 hover:cursor-pointer"
                          />
                </div>
            </div>
        </section>
    );
}
