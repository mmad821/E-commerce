import React from "react";
import prodocts from "./prodocts.json";

function MoreProductsConsole({ addToCart }) {
  const consoleProducts = prodocts.filter(
    (product) => product.category === "console"
  );

  return (
    <div className="flex flex-wrap justify-center md:justify-start gap-6">
      {consoleProducts.map((product) => (
        <div
          key={product.id}
          className="w-[180px] flex flex-col items-center"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-[150px] h-[150px] object-contain"
          />

          <h2 className="h-[80px] mt-3 text-center text-sm font-medium flex items-center justify-center">
            {product.name}
          </h2>

          <button
            onClick={() => addToCart(product)}
            className="w-[150px] mt-3 bg-red-500 hover:bg-red-700 text-white rounded-lg py-2 transition"
          >
            افزودن به سبد خرید
          </button>
        </div>
      ))}
    </div>
  );
}

export default MoreProductsConsole;