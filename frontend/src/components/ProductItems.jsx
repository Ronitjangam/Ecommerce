import React, { useContext } from 'react'
import { ShopContext } from '../context/shopContext'
import { Link } from 'react-router-dom'

const ProductItems = ({id,image,name,price}) => {
    const {currency}=useContext(ShopContext)
  return (
    <Link className='text-gray-600 cursor-pointer' to={`/product/${id}`}>
        <div className="overflow-hidden">
            <img  alt="" className="hover:scale-110 transition ease-in-out" src={image[0]} />
        </div>
        <p className='pt-3 pb-1 text-sm'> {name}</p>
        <p className="text-sm font-medium">{price}{currency}</p>
    
    
    </Link>
  )
}

export default ProductItems