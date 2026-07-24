import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div className="flex flex-col w-full max-w-[220px] h-[330px] rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex h-[140px] items-center justify-center sm:h-[150px]">
        <img
          src={product.image}
          alt={product.name}
          className="h-[120px] w-[120px] object-contain sm:h-[150px] sm:w-[150px]"
        />
      </div>

      <h1 className="flex h-[80px] items-center justify-center px-2 text-center text-sm font-medium sm:text-base">
        {product.name}
      </h1>

      {addToCart && (
        <button
          onClick={() => addToCart(product)}
          className="mt-auto w-full rounded-lg bg-red-500 py-2 text-sm text-white transition hover:bg-red-700 sm:text-base"
        >
          افزودن به سبد خرید
        </button>
      )}
    </div>
  );
}

export default ProductCard;