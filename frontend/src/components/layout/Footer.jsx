import React from "react";
import { Footer_TEXT } from "../../../utils/constants/text";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-300 text-gray-700">
      <div className="px-10 lg:px-15 xl:px-35">
        <div className="mt-8 flex flex-wrap gap-y-10">

          {/* Column 1: Logo + Address */}
          <div className="order-1 w-full sm:w-1/2 lg:w-1/4 pr-10">
            <h2 className="text-xl font-bold mb-4 lg:mb-10">{Footer_TEXT.logo}</h2>
            <p className="text-sm text-gray-500 leading-6 whitespace-pre-line">
              {Footer_TEXT.address}
            </p>
          </div>

          {/* Column 2: Links */}
          <div className="order-2 sm:order-3 lg:order-2 w-1/2 lg:w-1/4 pr-6">
            <h3 className="text-sm font-semibold text-gray-400">{Footer_TEXT.linksTitle}</h3>
            <ul className="mt-4 lg:mt-10 font-bold">
              {Footer_TEXT.links.map((link, index) => (
                <li key={index} className="mt-5 lg:mt-8">
                  <a href="#" className="hover:underline">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Help */}
          <div className="order-3 sm:order-4 lg:order-3 w-1/2 lg:w-1/4 pr-6">
            <h3 className="text-sm font-semibold text-gray-400">{Footer_TEXT.helpTitle}</h3>
            <ul className="mt-4 lg:mt-10 font-bold">
              {Footer_TEXT.help.map((item, index) => (
                <li key={index} className="mt-5 lg:mt-8">
                  <a href="#" className="hover:underline">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="order-4 sm:order-2 lg:order-4 w-full sm:w-1/2 lg:w-1/4 pr-6">
            <h3 className="text-sm font-semibold text-gray-400 mb-4 lg:mb-10">{Footer_TEXT.newsletterTitle}</h3>
            <form className="flex pb-1 gap-2">
              <input
                type="email"
                placeholder={Footer_TEXT.newsletterPlaceholder}
                className="flex-1 outline-none text-sm text-gray-600 placeholder-gray-400 w-20 pb-1 border-b"
              />
              <button
                type="submit"
                className="ml-2 font-semibold text-sm border-b pb-1"
              >
                {Footer_TEXT.newsletterButton}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-gray-300 mt-8">
          <p className="text-sm text-black py-4">{Footer_TEXT.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
