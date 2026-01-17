

import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../assets/Loading4.webm";
import Breadcrums from "../components/Breadcrums";
import { IoCartOutline } from "react-icons/io5";
import { useCart } from "../context/CartContext";

const SingleProduct = () => {
  const { id } = useParams();
  const [singleProduct, setSingleProduct] = useState(null);
  const { addToCart } = useCart();

  const getSingleProduct = async () => {
    try {
      const res = await axios.get(
        `https://dummyjson.com/products/${id}`
      );
      setSingleProduct(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleProduct();
    window.scrollTo(0, 0);
  }, [id]);

  // 🔄 LOADER
  if (!singleProduct) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <video muted autoPlay loop className="w-[120px]">
          <source src={Loading} type="video/webm" />
        </video>
      </div>
    );
  }

  const {
    title,
    description,
    price,
    discountPercentage,
    brand,
    category,
    thumbnail,
    rating,
  } = singleProduct;

  const originalPrice = Math.round(
    price + (price * discountPercentage) / 100
  );

  return (
    <div className="bg-gray-50 min-h-screen px-4 pb-12">
      <Breadcrums title={title} />

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* IMAGE SECTION */}
        <div className="flex items-center justify-center">
          <img
            src={thumbnail}
            alt={title}
            className="rounded-2xl w-full max-w-md object-cover hover:scale-105 transition duration-500"
          />
        </div>

        {/* DETAILS SECTION */}
        <div className="flex flex-col gap-5">
          <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900">
            {title}
          </h1>

          <div className="text-sm uppercase tracking-wide text-gray-500">
            {brand} · {category}
          </div>

          {/* PRICE */}
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-2xl font-bold text-red-500">
              ${price}
            </span>
            <span className="line-through text-gray-400">
              ${originalPrice}
            </span>
            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
              {discountPercentage}% OFF
            </span>
          </div>

          {/* RATING (OPTIONAL) */}
          {rating && (
            <div className="text-yellow-500 font-medium">
              ⭐ {rating} / 5
            </div>
          )}

          <p className="text-gray-600 leading-relaxed">
            {description}
          </p>

          {/* QUANTITY */}
          <div className="flex items-center gap-4">
            <label className="text-sm font-semibold text-gray-700">
              Quantity
            </label>
            <input
              type="number"
              min={1}
              value={1}
              readOnly
              className="w-20 border border-gray-300 rounded-lg px-3 py-2 text-center"
            />
          </div>

          {/* ACTION BUTTON */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => addToCart(singleProduct)}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full text-lg font-semibold transition shadow-lg hover:shadow-red-500/40"
            >
              <IoCartOutline className="w-6 h-6" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
