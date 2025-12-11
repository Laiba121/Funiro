import React, { useState } from "react";
import { AppIcons } from "../../components/ui/AppIcons";
import { motion, AnimatePresence } from "framer-motion";
import { Filter_Text, Category, Sizes } from "../../../utils/constants/text";

export default function FilterSlide({
  searchTerm,
  filterCategory,
  filterSize,
  filterTag,
  onFilterChange,
}) {
  const [tagSearch, setTagSearch] = useState("");
  const [showSidebar, setShowSidebar] = useState(false);

  const handleSearchChange = (e) => onFilterChange(e);

  const handleSelectChange = (e) => {
    onFilterChange(e);
    setShowSidebar(false);
  };

  const handleTagKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (tagSearch.trim() !== "") {
        onFilterChange({ target: { name: "tag", value: tagSearch } });
        setShowSidebar(false);
      }
    }
  };

  return (
    <div className="relative">
      <div className="flex justify-between items-center px-6 md:px-10 lg:px-20 py-4 bg-[#F9F1E7]">
        <input
          type="text"
          name="search"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder={Filter_Text.searchPlaceholder}
          className="border p-2 rounded w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
        />

        <button
          onClick={() => setShowSidebar(true)}
          className="flex items-center gap-2 text-md text-black border px-3 py-2 rounded hover:bg-gray-100 transition-all"
        >
          <AppIcons.Tune /> {Filter_Text.filter}
        </button>
      </div>

      <AnimatePresence>
        {showSidebar && (
          <>
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={() => setShowSidebar(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25 }}
              className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">
                  {Filter_Text.filter}
                </h2>
                <button
                  onClick={() => setShowSidebar(false)}
                  className="text-gray-500 text-xl hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <label className="font-semibold mb-1">{Filter_Text.categoryLabel}</label>
              <select
                name="category"
                value={filterCategory}
                onChange={handleSelectChange}
                className="border p-2 mb-4 rounded w-full focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                <option value="">{Filter_Text.allCategories}</option>
                {Category.map((c) => (
                  <option key={c.id} value={c.name.toLowerCase()}>
                    {c.name}
                  </option>
                ))}
              </select>

              <label className="font-semibold mb-1">{Filter_Text.sizeLabel}</label>
              <select
                name="size"
                value={filterSize}
                onChange={handleSelectChange}
                className="border p-2 mb-4 rounded w-full focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                <option value="">{Filter_Text.allSizes}</option>
                {Sizes.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>

              <label className="font-semibold mb-1">{Filter_Text.tagLabel}</label>
              <input
                type="text"
                name="tag"
                value={tagSearch}
                onChange={(e) => setTagSearch(e.target.value)}
                onKeyDown={handleTagKeyPress}
                placeholder={Filter_Text.tagPlaceholder}
                className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-gray-300"
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
