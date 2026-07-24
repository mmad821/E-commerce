import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import { checkLogin, getUser, logoutUser } from "../utils/auth";

function Header({search,setsearch}) {

  const [open,setOpen] = useState(false);
  const navigate = useNavigate();

const isLogin = checkLogin();

const user = getUser();

const logoutHandler = () => {
  logoutUser();
  navigate("/login");
};
  return (
    <div>


          <Menuehamberger open={open} setOpen={setOpen}/>


      <div className='hidden md:flex justify-between items-center m-20'>

     <div className='flex justify-center items-center gap-6'>


      <Link to="/shopingcart">
      <img src="/image/shopping-cart-svgrepo-com.svg " className='w-[30px] hover:bg-red-100 hover:rounded-lg hover:w-[40px]'/>
        </Link>
      <div className='w-[2px] h-[30px] bg-gray-200'></div>

    {
  isLogin ? (

    <div className="flex items-center gap-3">

      <h1 className="font-bold text-red-600">
        {user?.name}
      </h1>

      <button
        onClick={logoutHandler}
        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
      >
        خروج
      </button>

    </div>

  ) : (

    <div className="flex items-center justify-center text-center gap-3 w-[110px] h-[50px] border border-gray-300 rounded-lg">

      <Link to="/register">
        <h1 className="text-[15px] cursor-pointer hover:text-gray-400">
          ثبت نام
        </h1>
      </Link>

      <div className="w-[2px] h-[20px] bg-black"></div>

      <Link to="/login">
        <h1 className="text-[15px] cursor-pointer hover:text-gray-400">
          ورود
        </h1>
      </Link>

    </div>

  )
}

        
            
    </div>


        <div className='relative'>

            <input className=' bg-gray-200 rounded-lg w-[500px] h-[50px] outline-none pl-[330px]  ' placeholder='جستجوی محصول ' value={search} onChange={(e)=>setsearch(e.target.value)}/>
            <img src="/image/search-alt-1-svgrepo-com (3).svg" className='w-[25px] absolute right-2 top-4' />

        </div>



    </div>


    {/* {نسخه موبایل} */}

    <div className="flex justify-between items-center mt-3 md:hidden">

      <div>
           <Link to="/shopingcart">
           
                <img src="/image/shopping-cart-svgrepo-com.svg" className='w-[25px] hover:bg-red-100 hover:rounded-lg hover:w-[30px] ' />
           
           </Link>
      </div>

       <div className='relative'>

            <input className=' bg-gray-200 rounded-lg w-[200px] h-[30px] outline-none pl-10   ' placeholder='جستجوی محصول ' value={search} onChange={(e)=>setsearch(e.target.value)} />
            <img src="/image/search-alt-1-svgrepo-com (3).svg" className='w-[20px] absolute right-2 top-2' />

        </div>

        <div>

          <img src="/image/hamburger-menu-mobile-svgrepo-com.svg" className="w-[30px]" onClick={()=>setOpen(true)}/>

        </div>



    </div>


    </div>
  )
}

export default Header



// {/* منوی کشویی همبرگری */}
function Menuehamberger({open,setOpen}) {
  return (
    <div dir="rtl" className={`fixed ${open?"top-0":"-top-268"} left-0 w-full h-screen bg-white flex flex-col nav transition-all duration-700 ease-in-out md:hidden z-50`}>

      <div className="pl-3 pt-3">
        <img
          src="/image/close-svgrepo-com (8).svg "
            className="w-[30px] close-btn"
            onClick={()=>setOpen(false)}
        />
      </div>

      <hr  className="mt-2" />

      <div>
        <ul>
          <Link to="/">  <li>صفحه اصلی</li></Link>
        
        </ul>
      </div>

         <hr className="mt-2"  />


      <div>
        <ul>

          <Link to="/MoreProductsMobail"> <li>موبایل</li></Link>

         
        </ul>
      </div>


         <hr className="mt-2"  />


      <div>
        <ul>
          <Link to="/MoreProductsConsole"> <li>کنسول</li></Link>
         
        </ul>
      </div>


          <hr className="mt-2"  />


      <div>
        <ul>

          <Link to="/MoreProductsHedphone"><li>هدفون</li></Link>
          
        </ul>
      </div>

      
          <hr className="mt-2"  />


      <div>
        <ul>
          <Link to="/MoreProductsBlototh"><li>اسپیکر</li></Link>
          
        </ul>
      </div>


          


      

    </div>
  );
}


