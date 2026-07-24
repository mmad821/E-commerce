import React from "react";
import prodocts from "../prodocts.json";

function MoreProductsBatry({ addToCart }) {
  return (
    <div className="flex flex-wrap justify-center md:justify-start gap-6">
      {prodocts
        .filter((p) => p.category === "batry")
        .map((prodoct) => (
          <div
            key={prodoct.id}
            className="w-[220px] h-[340px] flex flex-col items-center"
          >
            <img
              src={prodoct.image}
              alt={prodoct.name}
              className="w-[150px] h-[150px] object-contain"
            />

            <h1 className="h-[80px] flex items-center justify-center text-center mt-2">
              {prodoct.name}
            </h1>

            <button
              onClick={() => addToCart(prodoct)}
              className="w-full bg-red-500 text-white rounded-lg p-2 mt-auto hover:bg-red-700 transition"
            >
              افزودن به سبد خرید
            </button>
          </div>
        ))}
    </div>
  );
}

export default MoreProductsBatry;