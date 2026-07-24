import React from "react";
import prodocts from "../prodocts.json";

function MoreProductsHedphone({ addToCart }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
      {prodocts
        .filter((p) => p.category === "hedphone")
        .map((prodoct) => (
          <div
            key={prodoct.id}
            className="flex flex-col items-center justify-between "
          >
            <img
              src={prodoct.image}
              alt={prodoct.name}
              className="w-[120px] sm:w-[140px] md:w-[150px]"
            />

            <h1 className="w-full min-h-[80px] text-center mt-3 text-sm sm:text-base">
              {prodoct.name}
            </h1>

            <button
              onClick={() => addToCart(prodoct)}
              className="w-full sm:w-[150px] bg-red-500 text-white rounded-lg p-2 mt-4 hover:bg-red-700 transition"
            >
              افزودن به سبد خرید
            </button>
          </div>
        ))}
    </div>
  );
}

export default MoreProductsHedphone;