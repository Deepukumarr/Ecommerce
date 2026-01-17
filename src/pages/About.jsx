

import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 py-14 px-4 sm:px-6 lg:px-20">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-12">

        {/* HEADER */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            About <span className="text-red-600">Zentro</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Your trusted destination for quality products that elevate your everyday lifestyle.
          </p>
        </div>

        {/* INTRO */}
        <p className="text-gray-700 text-lg leading-relaxed">
          Welcome to{" "}
          <span className="font-semibold text-red-600">Zentro</span>, your
          go-to marketplace for carefully curated products designed to bring
          comfort, style, and value into your daily life. From beauty and
          personal care to home essentials, we bring everything together — all
          in one seamless shopping experience.
        </p>

        {/* MISSION */}
        <div className="bg-gray-50 rounded-2xl p-6 space-y-3">
          <h2 className="text-2xl font-bold text-red-600">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            At Zentro, our mission is to make high-quality products accessible
            to everyone. We focus on reliable sourcing, competitive pricing, and
            fast, secure delivery — ensuring satisfaction at every step of your
            journey with us.
          </p>
        </div>

        {/* WHY CHOOSE */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-red-600">
            Why Choose Zentro?
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-red-500 font-bold">✓</span>
              Carefully curated, high-quality products
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-500 font-bold">✓</span>
              Simple and secure shopping experience
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-500 font-bold">✓</span>
              Fast and reliable delivery
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-500 font-bold">✓</span>
              Easy returns and hassle-free service
            </li>
          </ul>
        </div>

        {/* VISION */}
        <div className="bg-gray-50 rounded-2xl p-6 space-y-3">
          <h2 className="text-2xl font-bold text-red-600">Our Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            Our vision is to become a trusted lifestyle marketplace where
            customers shop with confidence. We aim to grow with our users by
            expanding our product range, embracing innovation, and building
            long-term trust.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center space-y-4 pt-6 border-t">
          <h3 className="text-2xl font-bold text-gray-900">
            Join the <span className="text-red-600">Zentro</span> Family
          </h3>
          <p className="text-gray-600 max-w-xl mx-auto">
            Whether you’re upgrading your lifestyle or shopping for everyday
            essentials — Zentro is here for you.
          </p>

          <Link to="/products">
            <button className="mt-4 bg-red-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-red-700 transition duration-300 shadow-lg hover:shadow-red-500/40">
              Start Shopping
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default About;
