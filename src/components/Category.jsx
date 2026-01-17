
import React from "react";
import { getData } from "../context/DataContext";
import { useNavigate } from "react-router-dom";

const Category = () => {
  const navigate = useNavigate();
  const { data } = getData();

  // ✅ Unique categories (safe)
  const getUniqueCategory = (data, property) => {
    if (!data || data.length === 0) return [];
    let newVal = data.map((item) => item[property]);
    return [...new Set(newVal.filter(Boolean))];
  };

  const categoryOnlyData = getUniqueCategory(data, "category");

  return (
    <div className="bg-[#101829]">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-center md:justify-around py-7 px-4">
        {categoryOnlyData.length > 0 ? (
          categoryOnlyData.map((item, index) => (
            <button
              key={index}
              onClick={() =>
                navigate(`/category/${encodeURIComponent(item)}`)
              }
              className="uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-4 py-2 rounded-md cursor-pointer hover:opacity-90 transition"
            >
              {item}
            </button>
          ))
        ) : (
          <p className="text-gray-400 text-sm">
            Loading categories...
          </p>
        )}
      </div>
    </div>
  );
};

export default Category;
