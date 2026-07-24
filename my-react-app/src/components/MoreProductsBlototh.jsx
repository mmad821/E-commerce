
import React from "react";
import prodocts from "../prodocts.json";

function MoreProductsBlototh({ addToCart }) {
  return (
    <div className="flex flex-wrap justify-center items-center md:justify-start">
      {prodocts.filter((p)=>p.category==="bolototh").map((prodoct) => (
        <div
          key={prodoct.id}
          className="flex flex-col items-center h-full"
        >
          <img
            src={prodoct.image}
            alt={prodoct.name}
            className="w-[150px]"
          />

          <h1 className="max-w-[300px] min-h-[80px] text-center mt-2">
            {prodoct.name}
          </h1>

          <button
            onClick={() => addToCart(prodoct)}
            className="w-[150px] bg-red-500 text-white rounded-lg p-2 mt-auto hover:bg-red-700"
          >
            افزودن به سبد خرید
          </button>
        </div>
      ))}
    </div>
  );
}

export default MoreProductsBlototh;




