import React from "react";
import { AppIcons } from "../../components/ui/AppIcons";
import { Features_Text } from "../../../utils/constants/text";

export default function Features() {
  const icons = [
    AppIcons.Trophy,
    AppIcons.Check,
    AppIcons.Shipping,
    AppIcons.Support,
  ];

  return (
    <section className="bg-[#FFF9F1] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between gap-8 lg:gap-6">
          {Features_Text.map((item, index) => {
            const Icon = icons[index];
            return (
              <div
                key={index}
                className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 w-full sm:w-[47%] lg:w-[23%]"
              >
                <Icon className="text-4xl text-gray-800 shrink-0" />
                <div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
