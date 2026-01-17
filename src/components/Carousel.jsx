import React, { useEffect } from "react";
import { getData } from "../context/DataContext";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { AiOutlineArrowRight } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import Category from "./Category";

const Carousel = () => {
  const { data, fetchAllProducts } = getData();
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllProducts();
  }, []);

  /* ➡️ RIGHT ARROW (CENTER + PREMIUM) */
  const NextArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="
        absolute right-6 top-1/2 -translate-y-1/2 z-20
        bg-white/90 backdrop-blur-md
        text-gray-800
        w-11 h-11 rounded-full
        flex items-center justify-center
        shadow-lg
        hover:bg-white hover:scale-110
        transition-all duration-300
      "
    >
      <AiOutlineArrowRight size={20} />
    </button>
  );

  const settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 3200,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <></>, // ❌ left arrow disabled
  };

  return (
    <div className="relative">
      <Slider {...settings}>
        {data?.slice(0, 7).map((item) => (
          <div
            key={item.id}
            className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e]"
          >
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between h-[620px] px-6">

              {/* LEFT CONTENT */}
              <div className="space-y-6 max-w-xl animate-fadeIn">
                <span className="inline-block bg-red-500/15 text-red-400 px-4 py-1 rounded-full text-sm font-semibold">
                  Best Deal of the Day
                </span>

                <h1 className="text-white text-3xl md:text-5xl font-extrabold leading-tight line-clamp-2">
                  {item.title}
                </h1>

                <p className="text-gray-300 text-sm md:text-base leading-relaxed line-clamp-3">
                  {item.description}
                </p>

                <button
                  onClick={() => navigate(`/products/${item.id}`)}
                  className="
                    bg-red-500 hover:bg-red-600
                    text-white px-7 py-3 rounded-full
                    font-semibold text-lg
                    transition shadow-lg
                    hover:shadow-red-500/40
                  "
                >
                  Shop Now
                </button>
              </div>

              {/* RIGHT IMAGE */}
              <div className="relative mt-10 md:mt-0">
                <div className="absolute inset-0 bg-red-500 blur-3xl opacity-20 rounded-full"></div>

                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="
                    relative w-[260px] md:w-[460px]
                    rounded-3xl shadow-2xl
                    hover:scale-105 transition duration-500
                  "
                />
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* CATEGORY STRIP */}
      <Category />
    </div>
  );
};

export default Carousel;
