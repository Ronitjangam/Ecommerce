import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/shopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/relatedPRoducts';


const Product = () => {

  const {productId}=useParams()
  const {products,currency,addToCart}=useContext(ShopContext)
  

  //State
  const [productData,setProductData]=useState(false)
  const [image,setImage]=useState()
  const [size,setSize]=useState("")



  const fetchProductData= async()=>{
    products.map((item)=>{
      if(item._id===productId){
        setProductData(item)
        setImage(item.image[0])
        
        return null;
      }
    })
  }
  


  useEffect(()=>{
    fetchProductData()
  },[productId])

  
  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* product data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* product images */}
        <div className='flex-1 flex flex-col-reverse sm:flex-row gap-3'>
          <div className="flex flex-col overflow-x-auto justify-between sm:w-[24%] sm:justify-normal w-[24%]">
            {productData.image.map((item,index)=>(
              <img src={item} key={index} onClick={()=>(setImage(item))} className='w-full mb-3 sm:mb-1 sm:w-full  flex-shrink-0 cursor-pointer'/>
            ))}
          </div>
          <div className="w-full sm:w-[80%] ">
            <img className='w-full  h-full' src={image} alt="" />
          </div>


        </div>
        {/*------------- Product Info */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className="flex item-center gap-1 mt-2">
            <img src={assets.star_icon} className='w-5  h-5'  alt="" />
            <img src={assets.star_icon} className='w-5  h-5' alt="" />
            <img src={assets.star_icon} className='w-5 h-5' alt="" />
            <img src={assets.star_icon} className='w-5  h-5' alt="" />
            <img src={assets.star_dull_icon} className='w-5  h-5' alt="" />
            <p className='p-2 '>(122)</p>
          </div>
          <p className='mt-2 text-xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-2 text-gray-500 w-4/5'>{productData.description}</p>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item,index)=>(
                
                <button className={`border border-gray-100 py-2 px-4 bg-gray-100 ${item===size?'border-orange-400':''}`} onClick={()=>(setSize(item))} key={index}>{item} 
                </button>
              ))}
            </div>
          </div>
          <button className='bg-black text-white text-sm px-8 py-3 active:bg-gray-700' onClick={()=>addToCart(productData._id,size)}>Add to cart</button>
          <hr className='mt-8 sm:w-4/5'/>
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Orignal Products</p>
            <p>Cash on delivery is available on this product</p>
            <p>Easy return and exchange policy within 7 days </p>
          </div>
        </div>

      </div>
      {/* Description and review */}
      <div className='mt-20'>
        <div className="flex">
          <b className='border px-5 py-3 text-sm'>Description</b>
          <b className='border px-5 py-3 text-sm'>Reviews(122)</b>
        </div>
        <div className="flex flex-col text-gray-500 gap-4 border px-6 py-6 text-sm">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error ad architecto quo, saepe reiciendis qui, quae magni repudiandae eius perspiciatis officiis necessitatibus ullam praesentium quod similique. Earum nostrum aperiam suscipit!</p>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Reprehenderit voluptas nam numquam animi, iusto vitae nesciunt quod blanditiis! Incidunt quaerat sed magni. Aliquid porro, quam natus vitae molestias officiis accusantium!</p>
        </div>

      </div>
      {/* display related products */}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>

    </div>
  ):(
    <div className='opacity-0'>

    </div>
  )
}

export default Product;