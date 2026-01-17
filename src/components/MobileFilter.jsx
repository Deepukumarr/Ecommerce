import React from "react";
import { FaFilter, FaTimes } from "react-icons/fa";
import { getData } from "../context/DataContext";

const MobileFilter = ({
  openFilter,
  setOpenFilter,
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
    <>
      {/* TOP BAR */}
      <div className="md:hidden bg-white flex justify-between items-center px-4 py-3 mt-5 rounded-lg shadow-sm">
        <h1 className="font-semibold text-lg text-gray-800">Filters</h1>
        <button
          onClick={() => setOpenFilter(true)}
          className="p-2 rounded-full bg-gray-100"
        >
          <FaFilter className="text-gray-700" />
        </button>
      </div>

      {/* OVERLAY */}
      {openFilter && (
        <div className="fixed inset-0 bg-black/40 z-40 md:hidden">
          {/* DRAWER */}
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-5 max-h-[85vh] overflow-y-auto">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Filter Products
              </h2>
              <button
                onClick={() => setOpenFilter(false)}
                className="p-2 rounded-full bg-gray-100"
              >
                <FaTimes />
              </button>
            </div>

            {/* SEARCH */}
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

            {/* CATEGORY */}
            <div className="mt-6">
              <h3 className="font-semibold text-lg mb-3">Categories</h3>
              <div className="space-y-2">
                {categoryOnlyData?.map((item, index) => (
                  <label
                    key={index}
                    className="flex items-center gap-2 text-gray-700"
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
              <h3 className="font-semibold text-lg mb-3">Brand</h3>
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

            {/* PRICE */}
            <div className="mt-6">
              <h3 className="font-semibold text-lg mb-2">Price Range</h3>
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

            {/* ACTIONS */}
            <div className="mt-8 flex gap-3">
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setBrand("All");
                  setPriceRange([0, 5000]);
                }}
                className="
                  flex-1 py-2 rounded-full
                  border border-gray-300
                  text-gray-700 font-semibold
                "
              >
                Reset
              </button>

              <button
                onClick={() => setOpenFilter(false)}
                className="
                  flex-1 py-2 rounded-full
                  bg-red-500 hover:bg-red-600
                  text-white font-semibold
                "
              >
                Apply
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default MobileFilter;
