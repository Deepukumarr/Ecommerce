

import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../assets/Loading4.webm";
import { ChevronLeft } from "lucide-react";
import ProductListView from "../components/ProductListView";

const CategoryProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { category } = useParams();
  const navigate = useNavigate();

  const getFilterData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://dummyjson.com/products/category/${category}`
      );
      setProducts(res.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getFilterData();
    window.scrollTo(0, 0);
  }, [category]);

  /* 🔄 LOADER */
  if (loading) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <video muted autoPlay loop className="w-[120px]">
          <source src={Loading} type="video/webm" />
        </video>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 mb-14 px-4">
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-gray-700 hover:text-red-500 transition"
        >
          <ChevronLeft size={20} />
          <span className="font-medium">Back</span>
        </button>

        <h1 className="text-2xl md:text-3xl font-bold capitalize text-gray-800">
          {category.replace("-", " ")}
        </h1>
      </div>

      {/* EMPTY STATE */}
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[300px] text-gray-500">
          <p className="text-lg font-semibold">
            No products found in this category
          </p>
        </div>
      ) : (
        /* PRODUCT LIST */
        <div className="space-y-4">
          {products.map((product) => (
            <ProductListView key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryProduct;
