import React from "react";

const getPages = (current, total) => {
  const pages = [];

  if (total <= 5) {
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    if (current <= 3) {
      pages.push(1, 2, 3, "...", total);
    } else if (current >= total - 2) {
      pages.push(1, "...", total - 2, total - 1, total);
    } else {
      pages.push(
        1,
        "...",
        current - 1,
        current,
        current + 1,
        "...",
        total
      );
    }
  }

  return pages;
};

const Pagination = ({ page, pageHandler, dynamicPage }) => {
  if (dynamicPage <= 1) return null;

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {/* PREV */}
      <button
        disabled={page === 1}
        onClick={() => pageHandler(page - 1)}
        className={`
          px-4 py-2 rounded-full font-medium
          transition
          ${
            page === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-red-500 hover:bg-red-600 text-white"
          }
        `}
      >
        Prev
      </button>

      {/* PAGE NUMBERS */}
      {getPages(page, dynamicPage).map((item, index) => {
        if (item === "...") {
          return (
            <span
              key={index}
              className="px-2 text-gray-400 select-none"
            >
              …
            </span>
          );
        }

        return (
          <button
            key={index}
            onClick={() => pageHandler(item)}
            className={`
              w-10 h-10 rounded-full
              flex items-center justify-center
              font-semibold
              transition
              ${
                item === page
                  ? "bg-red-500 text-white shadow-md shadow-red-500/40"
                  : "bg-white border hover:bg-red-50 hover:text-red-500"
              }
            `}
          >
            {item}
          </button>
        );
      })}

      {/* NEXT */}
      <button
        disabled={page === dynamicPage}
        onClick={() => pageHandler(page + 1)}
        className={`
          px-4 py-2 rounded-full font-medium
          transition
          ${
            page === dynamicPage
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-red-500 hover:bg-red-600 text-white"
          }
        `}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
