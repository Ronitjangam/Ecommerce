import React, { useEffect, useState } from 'react'
import { backendURL } from '../App'
import axios from 'axios'
import { toast } from 'react-toastify'

const List = ({token}) => {

  const [list,setList]=useState([])

  const fetchList=async()=>{
    try {
      const response=await axios.get(backendURL + 'api/product/list')
      if (response.data){
        
        setList(response.data.product)
      }
      else{
        toast.error(response.data.message)
      }
      
    } catch (error) {
      console.log(error)
      
    }
  }


  const removeProduct=async(id)=>{

    try {
      const response=await axios.post(backendURL + 'api/product/remove',{id},{headers:{token}})

      if (response.data.succes){
        toast.success(response.data.message)
        await fetchList();
      }
      else{
        toast.error(response.data.message)
      }
    } catch (error) {
        toast.error(error.message)
      
    }
    
  }


  useEffect(()=>{
    fetchList() 
    console.log(list)
    

    
  },[])



  return (
    <>
    <p className='mb-3'>All Product List</p>
    <div className='flex flex-col gap-2'>
      {/* List table title */}
      <div className='hidden sm:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
        <b>Image</b>
        <b>Name</b>
        <b>Price</b>
        <b>Category</b>
        <b className='text-center'>Action</b>
      </div>

      {/* Product List */}

      {
        list.map((item,index)=>(
          <div className='grid grid-cols-[1fr_3fr_1fr] sm:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 px-2 py-1 border border-gray-300 text-sm' key={index}>
            <img className='w-12 ' src={item.image[0]} alt="" />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>{item.price} $</p>
            <p onClick={()=>removeProduct(item._id)} className='text-center  text-lg cursor-pointer'>X</p>
          </div>
        ))
      }
    </div>
    </>
  )
}

export default List