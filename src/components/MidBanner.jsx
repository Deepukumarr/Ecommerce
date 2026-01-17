import React from "react";
import { useNavigate } from "react-router-dom";
import banner from "../assets/banner1.jpg";

const MidBanner = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 py-16 px-4">
      <div
        className="
          relative max-w-7xl mx-auto
          h-[500px] md:h-[620px]
          rounded-3xl overflow-hidden
          bg-cover bg-center
        "
        style={{
          backgroundImage: `url(${banner})`,
          backgroundAttachment: "fixed",
        }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center text-white px-6 max-w-3xl">

            {/* BADGE */}
            <span className="inline-block mb-4 px-5 py-1 rounded-full text-sm font-semibold bg-red-500/20 text-red-400">
              Zentro Exclusive
            </span>

            {/* MAIN HEADING */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Smart Shopping Starts with <span className="text-red-400">Zentro</span>
            </h1>

            {/* SUB HEADING */}
            <p className="text-base md:text-xl text-gray-200 mb-8 leading-relaxed">
              Quality products for everyday life — trusted brands, great prices,
              and fast delivery, all in one place.
            </p>

            {/* CTA BUTTON */}
            <button
              onClick={() => navigate("/products")}
              className="
                bg-red-500 hover:bg-red-600
                text-white font-semibold
                px-8 py-3 rounded-full
                text-lg
                transition-all duration-300
                shadow-lg hover:shadow-red-500/40
              "
            >
              Explore Products
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default MidBanner;
