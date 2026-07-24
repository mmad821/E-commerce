import React from 'react'
import { Link } from 'react-router-dom'

function Body() {
  return (
    <div>

        <div className='flex justify-center items-center '>


            <div className='grid grid-cols-2 mt-10  md:grid-cols-3 gap-3 md:mt-0 '>

        

                 <div>

                    <Link to="/MoreProductsHedphone">

                            <img src="/image/headphone-va-headset.webp" alt="" className='w-[150px] rounded-lg hover:p-2' />

        
                    
                    </Link>
                    



                </div>

                <div>


                    
                    <Link to="/MoreProductsMobail"><img src="/image/mobile.webp" alt="" className='w-[150px] rounded-lg hover:p-2' /></Link>


                </div>

                   <div>


                  
                    <Link to="/MoreProductsConsole"><img src="/image/consul-game.webp" alt="" className='w-[150px] rounded-lg hover:p-2' /></Link>



                </div>

                   <div>


                        <Link to="/MoreProductsJanbi"> <img src="/image/janebi-mobile.webp" alt="" className='w-[150px] rounded-lg hover:p-2' /></Link>
                   


                </div>

                  <div>

                  
                    <Link to="/MoreProductsBatry">

                         <img src="/image/bank-battery.webp" alt="" className='w-[150px] rounded-lg hover:p-2' />

                    </Link>
                   


                </div>

                 <div>

                        
                        <Link to="/MoreProductsBlototh"><img src="/image/speaker-bluetooth.webp" alt="" className='w-[150px] rounded-lg hover:p-2' /></Link>
                    


                </div>

            </div>



        </div>


       

   

    </div>
  )
}

export default Body




