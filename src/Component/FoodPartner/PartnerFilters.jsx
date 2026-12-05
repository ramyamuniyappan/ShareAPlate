
import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";

const PartnerFilters = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
}) => {
  const categories = [
    "All",
    "Restaurant",
    "Bakery",
    "Catering",
  ];

  return (
    <div className="mb-8 flex flex-col gap-5">

      {/* Search */}
      <div className="relative w-full">

        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#718C68]"
        />

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search food partners by name or location..."
          className="w-full rounded-2xl border border-[#DCE7DD] bg-white py-4 pl-12 pr-4 text-sm text-[#174E37] outline-none transition focus:border-[#718C68] focus:ring-2 focus:ring-[#718C68]/20"
        />

      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap items-center gap-3">

        <div className="mr-2 flex items-center gap-2 text-sm font-semibold text-[#174E37]">
          <SlidersHorizontal size={17} />
          Categories
        </div>

        {categories.map((category) => (

          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
              selectedCategory === category
                ? "bg-[#174E37] text-white shadow-md"
                : "border border-[#DCE7DD] bg-white text-[#405B43] hover:bg-[#E8F0E9]"
            }`}
          >
            {category}
          </button>

        ))}

      </div>

    </div>
  );
};

export default PartnerFilters;
