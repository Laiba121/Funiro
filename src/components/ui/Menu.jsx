import React from "react";
import { Link } from "react-router-dom";
import { HEADER_TEXT } from "../../../utils/constants/text";

export default function Menu({ items = [] }) {
  return (
    <nav className="flex flex-col sm:flex-row gap-6 md:gap-8 text-gray-800 font-medium">
      {items.map((item, index) => {
        if (item === "Home") {
          return (
            <Link key={index} to="/" className="hover:text-yellow-600">
              {item}
            </Link>
          );
        } else if (item === "Shop") {
          return (
            <Link key={index} to="/shop" className="hover:text-yellow-600">
              {item}
            </Link>
          );
        } else {
          return (
            <span key={index} className="hover:text-yellow-600 cursor-default">
              {item}
            </span>
          );
        }
      })}
    </nav>
  );
}
