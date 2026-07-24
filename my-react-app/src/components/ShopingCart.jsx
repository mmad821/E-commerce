import React from "react";

function ShopingCart({ cart, removeFromCart }) {
  return (
    <div className="flex justify-center gap-5 flex-wrap">

      {cart.length === 0 ? (
        <h1>سبد خرید خالی است.</h1>
      ) : (

        cart.map((product)=>(
          
          <div
          key={product.id}
          className="w-[220px] h-[330px] border rounded-xl p-4 flex flex-col items-center"
          >

            <img
            src={product.image}
            alt={product.name}
            className="w-[150px] h-[150px] object-contain"
            />

            <h2 className="text-center mt-3">
              {product.name}
            </h2>


            <button
            onClick={()=>removeFromCart(product.id)}
            className="mt-auto bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              حذف
            </button>


          </div>

        ))

      )}

    </div>
  );
}

export default ShopingCart;