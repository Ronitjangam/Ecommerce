import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/shopContext'
import Title from './Title'
import ProductItems from './ProductItems'


const BestSeller = () => {
    const {products}=useContext(ShopContext)
    const [bestSeller,SetBestSeller]=useState([])

    useEffect(()=>{
        const bestProducts=products.filter((item)=>(item.bestseller))
        SetBestSeller(bestProducts)
    },[products])

  return (
    <div className="my-10">
        <div className="text-center text-3xl py-8">
            <Title text1={'Best'} text2={'Sellers'}/>
            <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. obcaecati eum placeat repudiandae ut expedita quam. Adipisci, in temporibus.</p>

        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 lg-grid-cols-5 gap-4 gap-y-6">

            
            {bestSeller.map((item,index)=>(
    
                
                <ProductItems key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>


            ))}
        </div>


    </div>
  )
}

export default BestSeller;