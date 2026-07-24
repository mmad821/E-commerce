import React from "react";
import { Link } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import prodocts from "../prodocts.json";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import Body from "./Body";



function Home({ addToCart, search }) {
  const filteredProducts = prodocts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Body />

      {search.trim() !== "" ? (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5 m-5">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))
          ) : (
            <h1 className="text-center text-red-500 text-2xl col-span-full">
              محصولی یافت نشد
            </h1>
          )}
        </div>
      ) : (
        <>


        
    <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 mx-4 my-6 md:mx-10 md:my-10">
            <div className="flex justify-center items-center gap-2">
                  <img
                      src="/image/arrow-left-5-svgrepo-com.svg"
                      alt=""
                      className="w-6 md:w-9"
                  />

                  <Link to="/MoreProductsMobail">
                      <h1 className="text-red-600 text-base md:text-xl">
                       محصولات بیشتر   
                      </h1>
                    </Link>
              </div>

               <div>
                    <h1 className="text-2xl md:text-4xl font-bold">
                       موبایل 
                    </h1>
                </div>
            </div>


      <Swiper
        slidesPerView={4}
        spaceBetween={20}
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={false}
        breakpoints={{
          320: {
            slidesPerView: 2,
          },
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 5,
          },
        }}
      >
        {prodocts.filter((p)=> p.category==="mobail").map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard
              product={product}
              addToCart={addToCart}
            />
          </SwiperSlide>
        ))}
       
      </Swiper>


        {/* 2 line console */}

         <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 mx-4 my-6 md:mx-10 md:my-10">
            <div className="flex justify-center items-center gap-2">
                  <img
                      src="/image/arrow-left-5-svgrepo-com.svg"
                      alt=""
                      className="w-6 md:w-9"
                  />

                  <Link to="/MoreProductsConsole">
                      <h1 className="text-red-600 text-base md:text-xl">
                       محصولات بیشتر   
                      </h1>
                    </Link>
              </div>

               <div>
                    <h1 className="text-2xl md:text-4xl font-bold">
                       کنسول بازی
                    </h1>
                </div>
            </div>






          <Swiper slidesPerView={4}
        spaceBetween={20}
        modules={[Autoplay]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={false}
        breakpoints={{
          320: {
            slidesPerView: 2,
          },
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 5,
          },
        }}>

            {
              prodocts.filter((p)=>p.category === "console").map((product)=>(


                <SwiperSlide key={product.id}>

                    <ProductCard
                    product={product}
                    addToCart={addToCart}
                    />

                </SwiperSlide>

              
              

            


                ))
            }


          </Swiper>


          {/* 3 */}

           <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 mx-4 my-6 md:mx-10 md:my-10">
            <div className="flex justify-center items-center gap-2">
                  <img
                      src="/image/arrow-left-5-svgrepo-com.svg"
                      alt=""
                      className="w-6 md:w-9"
                  />

                  <Link to="/MoreProductsBlototh">
                      <h1 className="text-red-600 text-base md:text-xl">
                       محصولات بیشتر   
                      </h1>
                    </Link>
              </div>

               <div>
                    <h1 className="text-2xl md:text-4xl font-bold">
                       اسپیکر بلوتوث 
                    </h1>
                </div>
            </div>


              <Swiper slidesPerView={4}
        spaceBetween={20}
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={false}
        breakpoints={{
          320: {
            slidesPerView: 2,
          },
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 5,
          },
        }}>

            {
              prodocts.filter((p)=>p.category === "bolototh").map((product)=>(


                <SwiperSlide key={product.id}>

                    <ProductCard
                    product={product}
                    addToCart={addToCart}
                    />

                </SwiperSlide>

                ))
            }


          </Swiper>

            {/* 4line */}

         <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 mx-4 my-6 md:mx-10 md:my-10">
            <div className="flex justify-center items-center gap-2">
                  <img
                      src="/image/arrow-left-5-svgrepo-com.svg"
                      alt=""
                      className="w-6 md:w-9"
                  />

                  <Link to="/MoreProductsBatry">
                      <h1 className="text-red-600 text-base md:text-xl">
                       محصولات بیشتر   
                      </h1>
                    </Link>
              </div>

               <div>
                    <h1 className="text-2xl md:text-4xl font-bold">
                       بانک باتری
                    </h1>
                </div>
            </div>




               <Swiper slidesPerView={4}
        spaceBetween={20}
        modules={[Autoplay]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={false}
        breakpoints={{
          320: {
            slidesPerView: 2,
          },
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 5,
          },
        }}>

            {
              prodocts.filter((p)=>p.category === "batry").map((product)=>(


                <SwiperSlide key={product.id}>

                    <ProductCard
                    product={product}
                    addToCart={addToCart}
                    />

                </SwiperSlide>

                ))
            }


          </Swiper>



 {/* 5line */}

         <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 mx-4 my-6 md:mx-10 md:my-10">
            <div className="flex justify-center items-center gap-2">
                  <img
                      src="/image/arrow-left-5-svgrepo-com.svg"
                      alt=""
                      className="w-6 md:w-9"
                  />

                  <Link to="/MoreProductsJanbi">
                      <h1 className="text-red-600 text-base md:text-xl">
                       محصولات بیشتر   
                      </h1>
                    </Link>
              </div>

               <div>
                    <h1 className="text-2xl md:text-4xl font-bold">
                      جانبی موبایل
                    </h1>
                </div>
            </div>




               <Swiper slidesPerView={4}
        spaceBetween={20}
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={false}
        breakpoints={{
          320: {
            slidesPerView: 2,
          },
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 5,
          },
        }}>

            {
              prodocts.filter((p)=>p.category === "janbi").map((product)=>(


                <SwiperSlide key={product.id}>

                    <ProductCard
                    product={product}
                    addToCart={addToCart}
                    />

                </SwiperSlide>

              
              

            


                ))
            }


          </Swiper>


{/* 6line */}

         <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 mx-4 my-6 md:mx-10 md:my-10">
            <div className="flex justify-center items-center gap-2">
                  <img
                      src="/image/arrow-left-5-svgrepo-com.svg"
                      alt=""
                      className="w-6 md:w-9"
                  />

                  <Link to="/MoreProductsHedphone">
                      <h1 className="text-red-600 text-base md:text-xl">
                       محصولات بیشتر   
                      </h1>
                    </Link>
              </div>

               <div>
                    <h1 className="text-2xl md:text-4xl font-bold">
                      هدفون و هدست
                    </h1>
                </div>
            </div>


               <Swiper slidesPerView={4}
        spaceBetween={20}
        modules={[Autoplay]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={false}
        breakpoints={{
          320: {
            slidesPerView: 2,
          },
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 5,
          },
        }}>

            {
              prodocts.filter((p)=>p.category === "hedphone").map((product)=>(


                <SwiperSlide key={product.id}>

                    <ProductCard
                    product={product}
                    addToCart={addToCart}
                    />

                </SwiperSlide>

                ))
            }


          </Swiper>



        
         
        </>
      )}
    </div>
  );
}

export default Home