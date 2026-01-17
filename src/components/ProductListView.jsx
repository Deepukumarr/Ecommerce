import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { IoCartOutline } from "react-icons/io5";

const ProductListView = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const originalPrice = Math.round(
    product.price +
      (product.price * product.discountPercentage) / 100
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition p-4 mb-4">
      <div className="flex flex-col md:flex-row gap-6 items-center">

        {/* IMAGE */}
        <div
          onClick={() => navigate(`/products/${product.id}`)}
          className="
            w-full md:w-56 h-48 md:h-56
            flex items-center justify-center
            bg-gray-50 rounded-xl
            cursor-pointer overflow-hidden
          "
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="object-contain h-full hover:scale-105 transition"
          />
        </div>

        {/* DETAILS */}
        <div className="flex-1 space-y-3">
          <h1
            onClick={() => navigate(`/products/${product.id}`)}
            className="
              font-semibold text-lg md:text-xl
              line-clamp-2 cursor-pointer
              hover:text-red-500 transition
            "
          >
            {product.title}
          </h1>

          {/* PRICE */}
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">
              ${product.price}
            </span>
            <span className="text-sm line-through text-gray-400">
              ${originalPrice}
            </span>
            <span className="text-green-600 font-semibold text-sm">
              {Math.round(product.discountPercentage)}% OFF
            </span>
          </div>

          {/* DELIVERY INFO */}
          <p className="text-sm text-gray-600">
            FREE delivery{" "}
            <span className="font-semibold">Tomorrow</span>
            <br />
            Fastest delivery within{" "}
            <span className="font-semibold">24 hours</span>
          </p>

          {/* ACTION */}
          <button
            onClick={() => addToCart(product)}
            className="
              mt-2 inline-flex items-center gap-2
              bg-red-500 hover:bg-red-600
              text-white font-semibold
              px-5 py-2 rounded-full
              transition
            "
          >
            <IoCartOutline className="w-5 h-5" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductListView;
