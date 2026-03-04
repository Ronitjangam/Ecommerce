import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/shopContext'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import CartTotal from '../components/CartTotal'



const Cart = () => {

const {currency,products,cartItems,updateCartQuantity,navigate}=useContext(ShopContext)
const [cartData,setCartData]=useState([])



useEffect(()=>{
  const tempData=[]
  for (const items in cartItems){
    for (const item in cartItems[items]){
      if (cartItems[items][item]>0){
        tempData.push({
          _id:items,
          size:item,
          quantity:cartItems[items][item]
        })
      }

    }
  }
  console.log(tempData)
  setCartData(tempData)
},[cartItems])
  return (
    <div className='border-t pt-14'>
      <div className="text-xl mb-3">
          <Title text1={'Your '} text2={'Cart'}/>
      </div>

      <div>
        {cartData.map((item,index)=>{
          const productData=products.find((product)=>product._id===item._id)

          return(
            <div key={index} className='py-4 border-t border-b text-gray-600 grid grid-col'>
                <div className='flex justify-between image-start gap-6'>
                  <img src={productData.image[0]} className='w-16 sm:2-20' alt="" />
                <div>
                  
                      <p className='text-xs font-medium'>{productData.name}</p>


                      <div className="flex item-center mt-3 gap-5">
                        <p>{currency}{productData.price}</p>
                        <p className='px-3 border-0 bg-slate-100'>{item.size}</p>
                      </div>
                

                </div>


                <div>
                <input onChange={(e)=>e.target.value==='' || e.target.value==="0"?null:updateCartQuantity(item._id,item.size,Number(e.target.value))} className='border-0 max-w-20 px-1 py-0' type="number" min={1} defaultValue={item.quantity} />
                </div>

                <div>
                <img onClick={()=>updateCartQuantity(item._id,item.size,0)} src={assets.bin_icon} className='cursor-pointer w-4 mr-4' alt="" />
                </div>


                </div>
                
                

            
            </div>


          )

        })}
        
      </div>

      <div className="flex justify-end items-center ">
        <div className='mt-10 w-2/5'>
          <CartTotal/>
          <button onClick={()=>cartData.length>0?navigate('/placeOrder'):null} className='bg-black text-white w-[300px] px-3 py-2 block m-auto mt-10 rounded'>PROCEED TO CHECKOUT</button>
        </div>
        
      </div>
      
    </div>
  )
}

export default Cart