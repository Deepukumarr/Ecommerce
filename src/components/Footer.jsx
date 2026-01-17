import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaPinterest,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-gray-300">
      {/* TOP */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <Link to="/">
            <h1 className="text-3xl font-extrabold text-red-500">
              Zentro
            </h1>
          </Link>

          <p className="mt-3 text-sm text-gray-400 leading-relaxed">
            Powering your everyday life with quality products you can trust.
          </p>

          <div className="mt-4 text-sm space-y-1 text-gray-400">
            <p>📍 New Delhi, India</p>
            <p>📧 support@zentro.com</p>
            <p>📞 +91 99904 04319</p>
          </div>
        </div>

        {/* CUSTOMER SERVICE */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Customer Service
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              "Contact Us",
              "Shipping & Returns",
              "FAQs",
              "Order Tracking",
              "Size Guide",
            ].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-red-400 transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Follow Us
          </h3>
          <div className="flex gap-4">
            {[FaFacebook, FaInstagram, FaTwitter, FaPinterest].map(
              (Icon, i) => (
                <span
                  key={i}
                  className="
                    w-10 h-10 flex items-center justify-center
                    rounded-full bg-white/10
                    hover:bg-red-500 hover:text-white
                    transition cursor-pointer
                  "
                >
                  <Icon size={18} />
                </span>
              )
            )}
          </div>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Stay in the Loop
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            Subscribe for offers, updates & exclusive deals.
          </p>

          <form className="flex">
            <input
              type="email"
              placeholder="Your email address"
              className="
                w-full px-4 py-2 rounded-l-full
                bg-white/10 text-gray-200
                focus:outline-none focus:ring-2 focus:ring-red-500
              "
            />
            <button
              type="submit"
              className="
                px-5 rounded-r-full
                bg-red-500 hover:bg-red-600
                text-white font-semibold
                transition
              "
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()}{" "}
        <span className="text-red-500 font-semibold">
          Zentro
        </span>
        . All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
