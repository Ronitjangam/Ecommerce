import React from 'react'
import { ShopContext } from '../context/shopContext'
import Title from '../components/Title'
import { useContext } from 'react'

const Orders = () => {
  const {products,currency,quantity}=useContext(ShopContext)
  return (
    <div className='border-t pt-12'>
      <div className="text-2xl border-gray-600 ">
      <Title text1={'MY'} text2={'ORDERS'}/>
      </div>
      <div className="flex flex-col border-t border-gray-600 w-full mt-10 gap-5 items-center justify-between">
        {
          products.slice(1,4).map((item,index)=>(
            <div key={index} className='border-b border-gray-600 flex w-full items-start gap-6'>
              <div className='flex items-start gap-6'>
              <img className='h-[100px] px-2 py-2' src={item.image[0]} alt="" />
                <div className='mt-2'>
                  <p className='text-sm text-gray-800'>{item.name}</p>
                  <div className="flex">
                    <p className='text-sm mx-2 text-gray-600'>{currency}{item.price}</p>
                    <p className='text-sm mx-2 text-gray-600'>Quantity :1</p>
                    <p className='text-sm mx-2 text-gray-600'>Size : M</p>
                  </div>
                  <p className='text-sm mx-2 mt-5'>Date:<span className='text-gray-600'>12 Oct 2025</span></p>

                </div>
              </div>

              <div className='flex w-1/2 justify-center '>
                <div className="flex items-center gap-2 mt-10 border border-gray-400 px-2 py-1 rounded" >
                  <p className=' bg-green-400 min-w-2 h-2 rounded-full'></p>
                  <p className='text-base'>Ready To Ship</p>
                </div>
              </div>

              <div className='flex w-1/2 justify-center '>
                <div className="flex items-center gap-2 mt-10 border border-gray-400 px-2 py-1 rounded" >
                  
                  <button onClick={()=>console.log('track order')} className='text-base'>Track Order</button>
                </div>
              </div>

            </div>

          ))
        }
 
      </div>




    </div>
  )
}

export default Orders