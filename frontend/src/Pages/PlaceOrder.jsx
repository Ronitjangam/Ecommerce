import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/shopContext'

const PlaceOrder = () => {
  const [method,setMethod]=useState()
  const {navigate}=useContext(ShopContext)

  return (
    <div className='flex flex-col sm:flex-row justify-between gap-3 sm:pt-14 min-h[80vh]'>
      {/* left side */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl m-5">
          <Title text1={'Delivery'} text2={'Information'}/>
        </div>
        <div className="flex gap-3">
          <input type="text" placeholder='First Name'  className='w-full border border-gray-300 rounded py-1.5 px-3.5'/>
          <input type="text" placeholder='Last Name'  className='w-full border border-gray-300 rounded py-1.5 px-3.5'/>
         </div>
         <input type="email" placeholder='Email'  className='w-full border border-gray-300 rounded py-1.5 px-3.5'/>
         <input type="text" placeholder='Street'  className='w-full border border-gray-300 rounded py-1.5 px-3.5'/>
         <div className="flex gap-3">
          <input type="text" placeholder='City'  className='w-full border border-gray-300 rounded py-1.5 px-3.5'/>
          <input type="text" placeholder='State'  className='w-full border border-gray-300 rounded py-1.5 px-3.5'/>
         </div>
         <div className="flex gap-3">
          <input type="number" placeholder='Zipcode'  className='w-full border border-gray-300 rounded py-1.5 px-3.5'/>
          <input type="text" placeholder='Country'  className='w-full border border-gray-300 rounded py-1.5 px-3.5'/>
         </div>
         <input type="number" placeholder='Phone'  className='w-full border border-gray-300 rounded py-1.5 px-3.5'/>
      </div>
      {/* Text Right side */}
      <div className="mt-8">
        <div className="mt-5 min-w-80">
          <CartTotal/>
        </div>

        <div className="mt-12 text-2xl">
          <Title text1={'Payment'} text2={'Method'}/>
          <div className="flex gap-2  ">
            <div onClick={()=>setMethod('stripe')} className="flex item-center gap-2 py-2 px-2 border border-gray-300 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border border-gray-300 rounded-full ${method==='stripe'?'bg-green-500':''}`}></p>
              <img src={assets.stripe_logo} className='h-5 mx-5 w-full' alt="" />
            </div>
            <div onClick={()=>setMethod('razorpay')} className="flex item-center gap-2 py-2 px-2 border border-gray-300  cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border border-gray-300 rounded-full ${method==='razorpay'?'bg-green-500':''} `}></p>
              <img src={assets.razorpay_logo} className='h-5 mx-5 w-full' alt="" />
            </div>
            <div onClick={()=>setMethod('cod')} className="flex item-center gap-2 py-2 px-2 border border-gray-300  cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border border-gray-300  rounded-full ${method==='cod'?'bg-green-500':''}  `}></p>
              <p className='text-gray-500 text-sm '>CASH ON DELIVERY</p>
            </div>
          </div>
          <div className='flex flex-col items-center justfy-end mt-12'>
            <button onClick={()=>navigate('/Orders')} className='bg-black text-white text-sm px-5 py-2'>Place Order</button>
          </div>

        </div>

      </div>

    </div>
  )
}

export default PlaceOrder