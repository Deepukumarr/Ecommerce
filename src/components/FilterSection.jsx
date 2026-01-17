import React from "react";
import { getData } from "../context/DataContext";

const FilterSection = ({
  search,
  setSearch,
  brand,
  setBrand,
  priceRange,
  setPriceRange,
  category,
  setCategory,
  handleBrandChange,
  handleCategoryChange,
}) => {
  const { categoryOnlyData, brandOnlyData } = getData();

  return (
    <div className="hidden md:block bg-white mt-10 p-5 rounded-2xl shadow-md w-[260px] h-max">
      
      {/* SEARCH */}
      <div>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full p-2.5 rounded-md border
            focus:outline-none focus:ring-2 focus:ring-red-500
          "
        />
      </div>

      {/* CATEGORY */}
      <div className="mt-6">
        <h2 className="font-semibold text-lg mb-3 text-gray-800">
          Categories
        </h2>

        <div className="space-y-2">
          {categoryOnlyData?.map((item, index) => (
            <label
              key={index}
              className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-red-500 transition"
            >
              <input
                type="checkbox"
                checked={category === item}
                value={item}
                onChange={handleCategoryChange}
                className="accent-red-500"
              />
              <span className="uppercase text-sm">
                {item}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* BRAND */}
      <div className="mt-6">
        <h2 className="font-semibold text-lg mb-3 text-gray-800">
          Brand
        </h2>

        <select
          value={brand}
          onChange={handleBrandChange}
          className="
            w-full p-2.5 rounded-md border
            focus:outline-none focus:ring-2 focus:ring-red-500
          "
        >
          {brandOnlyData?.map(
            (item, index) =>
              item && (
                <option key={index} value={item}>
                  {item.toUpperCase()}
                </option>
              )
          )}
        </select>
      </div>

      {/* PRICE RANGE */}
      <div className="mt-6">
        <h2 className="font-semibold text-lg mb-2 text-gray-800">
          Price Range
        </h2>

        <p className="text-sm text-gray-600 mb-2">
          ${priceRange[0]} – ${priceRange[1]}
        </p>

        <input
          type="range"
          min="0"
          max="5000"
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], Number(e.target.value)])
          }
          className="w-full accent-red-500"
        />
      </div>

      {/* RESET */}
      <button
        onClick={() => {
          setSearch("");
          setCategory("All");
          setBrand("All");
          setPriceRange([0, 5000]);
        }}
        className="
          w-full mt-6 py-2 rounded-full
          bg-red-500 hover:bg-red-600
          text-white font-semibold
          transition
        "
      >
        Reset Filters
      </button>
    </div>
  );
};

export default FilterSection;
