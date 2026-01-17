import { UserButton, useUser } from "@clerk/clerk-react";
import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { X } from "lucide-react";

const ResponsiveMenu = ({ openNav, setOpenNav }) => {
  const { user } = useUser();

  return (
    <>
      {/* OVERLAY */}
      {openNav && (
        <div
          onClick={() => setOpenNav(false)}
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
        />
      )}

      {/* DRAWER */}
      <div
        className={`
          fixed top-0 left-0 z-30 h-screen w-[75%] max-w-[300px]
          bg-white shadow-2xl rounded-r-3xl
          transform transition-transform duration-300 ease-in-out
          ${openNav ? "translate-x-0" : "-translate-x-full"}
          md:hidden
        `}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <div className="flex items-center gap-3">
            {user ? (
              <UserButton appearance={{ elements: { avatarBox: "w-10 h-10" } }} />
            ) : (
              <FaUserCircle size={40} className="text-gray-400" />
            )}

            <div>
              <p className="font-semibold text-gray-800">
                {user ? `Hi, ${user.firstName}` : "Welcome"}
              </p>
              <p className="text-xs text-gray-500">
                {user ? "Zentro Member" : "Guest User"}
              </p>
            </div>
          </div>

          <button
            onClick={() => setOpenNav(false)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* NAV LINKS */}
        <nav className="px-6 py-8">
          <ul className="flex flex-col gap-6 text-lg font-semibold text-gray-800">
            {[
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              { name: "About", path: "/about" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setOpenNav(false)}
                className={({ isActive }) =>
                  `transition ${
                    isActive
                      ? "text-red-500"
                      : "hover:text-red-500"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </ul>
        </nav>

        {/* FOOTER */}
        <div className="mt-auto px-6 pb-6 text-sm text-gray-400">
          © {new Date().getFullYear()} Zentro
        </div>
      </div>
    </>
  );
};

export default ResponsiveMenu;
