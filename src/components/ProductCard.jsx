

import React from "react";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  return (
    <div
      className="
        bg-white rounded-2xl border border-gray-100
        hover:shadow-xl transition-all duration-300
        hover:-translate-y-1
        p-3
      "
    >
      {/* IMAGE */}
      <div
        onClick={() => navigate(`/products/${product.id}`)}
        className="
          relative w-full h-48
          flex items-center justify-center
          bg-gray-50 rounded-xl
          cursor-pointer overflow-hidden
        "
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="
            object-contain h-full
            transition duration-300
            hover:scale-105
          "
        />

        {/* DISCOUNT BADGE */}
        {product.discountPercentage && (
          <span
            className="
              absolute top-2 left-2
              bg-red-500 text-white
              text-xs font-semibold
              px-2 py-1 rounded-full
            "
          >
            {Math.round(product.discountPercentage)}% OFF
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="mt-3 space-y-1">
        <h2 className="font-semibold text-sm md:text-base line-clamp-1">
          {product.title}
        </h2>

        <p className="text-xs text-gray-500 line-clamp-2">
          {product.description}
        </p>

        <p className="text-xs text-gray-400 capitalize">
          {product.category}
        </p>

        {/* PRICE */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-lg font-bold text-gray-800">
            ${product.price}
          </span>

          {product.discountPercentage && (
            <span className="text-sm line-through text-gray-400">
              $
              {Math.round(
                product.price +
                  (product.price * product.discountPercentage) / 100
              )}
            </span>
          )}
        </div>

        {/* ADD TO CART */}
        <button
          onClick={() => addToCart(product)}
          className="
            mt-3 w-full
            bg-red-500 hover:bg-red-600
            text-white font-semibold
            py-2 rounded-full
            flex items-center justify-center gap-2
            transition
          "
        >
          <IoCartOutline className="w-5 h-5" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
