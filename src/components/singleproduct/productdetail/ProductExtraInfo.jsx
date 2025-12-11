import React from "react";
import { AppIcons } from "../../ui/AppIcons";

export default function ProductExtraInfo({ sku, category, tags, createdBy }) {
  return (
    <div className="mt-10 gap-5 flex flex-col text-sm text-gray-500 border-t border-gray-400 pt-10">
      <div className="flex">
        <p className="w-18">SKU</p>: {sku}
      </div>
      <div className="flex">
        <p className="w-18">Category</p>: {category}
      </div>
      <div className="flex">
        <p className="w-18">Tags</p>: {tags?.join(", ") || "N/A"}
      </div>
      <div className="flex mt-2">
        <p className="flex gap-3 w-18">Share</p>:
        <div className="flex flex-row ml-1 text-xl hover:cursor-pointer text-black gap-4">
          <a href="https://www.facebook.com/" target="_blank">
            <AppIcons.Facebook />
          </a>
          <a href="https://www.linkedin.com/" target="_blank">
            <AppIcons.LinkedIn />
          </a>
          <a href="https://twitter.com/" target="_blank">
            <AppIcons.Twitter />
          </a>
        </div>
      </div>
    </div>
  );
}
