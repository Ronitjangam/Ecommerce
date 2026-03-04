import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/shopContext'
import Title from './Title'
import ProductItems from './ProductItems'



const RelatedProducts = ({category,subCategory}) => {
    const {products}=useContext(ShopContext)
    const [related,setRelated]=useState([])
    
    

    useEffect(()=>{
        if(products.length>0){
            let ProductCopy=products.slice()
           
            ProductCopy=ProductCopy.filter((item)=>category===item.category);
            ProductCopy=ProductCopy.filter((item)=>subCategory===item.subCategory);
            
            setRelated(ProductCopy.slice(0,5))
            
        }
    },[products])
    
    

    
  return (
    <div className='my-24'>
        <div className="text-center text-3xl py-2">
            <Title text1={'Related'} text2={'Products'}/>
        </div>
        <div className="grid grid-col sm:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
            {
                related.map((item,index)=>(
                    <ProductItems key={index} id={item._id} name={item.name} price={item.price} image={item.image}/>
                ))
            }
        </div>
    </div>
  )
}

export default RelatedProducts