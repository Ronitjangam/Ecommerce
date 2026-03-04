import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { backendURL } from '../App'
import { toast } from 'react-toastify'

const Add = ({token}) => {

  const [image1,setImage1]=useState(false)
  const [image2,setImage2]=useState(false)
  const [image3,setImage3]=useState(false)
  const [image4,setImage4]=useState(false)
  const [name,setName]=useState('')
  const [description,setDescription]=useState('')
  const [price,setPrice]=useState("")
  const [category,setCategory]=useState("Men")
  const [subcategory,setSubCategory]=useState("Topwear")
  const [bestseller,setBestSeller]=useState(false)
  const [size,setSize]=useState([])

  const onSubmitHandler=async(e)=>{
    e.preventDefault()
    try {
      const formData=new FormData()
      formData.append("name",name)
      formData.append("description",description)
      formData.append("price",price)
      formData.append("category",category)
      formData.append("subCategory",subcategory)
      formData.append("bestseller",bestseller)
      formData.append("sizes",JSON.stringify(size))


      image1 && formData.append("image1",image1)
      image2 && formData.append("image2",image2)
      image3 && formData.append("image3",image3)
      image4 && formData.append("image4",image4)

      console.log(formData)

      const response=await axios.post(backendURL+'api/product/add',formData,{headers:{token}})
      console.log(response.data)
      if(response.data.success){
        toast.success(response.data.message)
        setName('')
        setDescription('')
        setPrice('')
        setImage1(false)
        setImage2(false)
        setImage3(false)
        setImage4(false)
        setPrice('')
      }

    } catch (error) {
      
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col w-full items start gap-3' action="">
      <div>
        <p className='mb-5'>Upload Image</p>


        <div className='flex gap-2'>
          <label htmlFor="image1">
            <img className='w-20' src={!image1?assets.upload_area:URL.createObjectURL(image1)} alt="" />
            <input onChange={(e)=>setImage1(e.target.files[0])} type="file" id='image1' hidden/>
          </label>
          <label htmlFor="image2">
            <img className='w-20' src={!image2?assets.upload_area:URL.createObjectURL(image2)} alt="" />
            <input onChange={(e)=>setImage2(e.target.files[0])} type="file" id='image2' hidden/>
          </label>
          <label htmlFor="image3">
            <img className='w-20' src={!image3?assets.upload_area:URL.createObjectURL(image3)} alt="" />
            <input onChange={(e)=>setImage3(e.target.files[0])} type="file" id='image3' hidden/>
          </label>
          <label htmlFor="image4">
            <img className='w-20' src={!image4?assets.upload_area:URL.createObjectURL(image4)} alt="" />
            <input onChange={(e)=>setImage4(e.target.files[0])} type="file" id='image4' hidden/>
          </label>
        </div>
      </div>


      <div className='w-full'>
        <p className='mb-3 '>Product Name</p>
        <input onChange={(e)=>setName(e.target.value)} className='w-full max-w-[500px] px-3 py-2' type="text" name="" id="" required/>
      </div>

      <div className='w-full'>
        <p className='mb-3 '>Product Description</p>
        <textarea onChange={(e)=>setDescription(e.target.value)} className='w-full max-w-[500px] px-3 py-2' placeholder='Write content Here....' type="text" name="" id="" required/>
      </div>


      <div className='flex flex-col sm:flex-row gap-3'>
        <div>
          <p className='mb-2'>Product Category</p>
          <select onChange={(e)=>setCategory(e.target.value)} className='w-[120px] px-3 py-2 ' >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Product Subcategory</p>
          <select onChange={(e)=>setSubCategory(e.target.value)} className='w-[120px] px-3 py-2 ' >
            <option value="TopWear">TopWear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Price</p>
          <input onChange={(e)=>setPrice(e.target.value)} className='w-[120px] px-3 py-2 ' type="number" placeholder='25' name="" id="" />
        </div>



  
      </div>


      <div>
        <div>
          <p className='mb-2'>Product Sizes</p>
          <div className='flex gap-3'>
            <div onClick={()=>setSize(prev=>prev.includes("S")?prev.filter(item=>item!=="S"):[...prev,"S"])} className={`${size.includes("S")?"bg-indigo-200":"bg-slate-200"}  hover:bg-slate-300 px-3 py-1 cursor-pointer`}>
              <p>S</p>
            </div>
            <div onClick={()=>setSize(prev=>prev.includes("M")?prev.filter(item=>item!=="M"):[...prev,"M"])} className={`${size.includes("M")?"bg-indigo-200":"bg-slate-200"}  hover:bg-slate-300 px-3 py-1 cursor-pointer`}>
              <p>M</p>
            </div>            
            <div onClick={()=>setSize(prev=>prev.includes("L")?prev.filter(item=>item!=="L"):[...prev,"L"])} className={`${size.includes("L")?"bg-indigo-200":"bg-slate-200"}  hover:bg-slate-300 px-3 py-1 cursor-pointer`}>
              <p>L</p>
            </div>
            <div onClick={()=>setSize(prev=>prev.includes("XL")?prev.filter(item=>item!=="XL"):[...prev,"XL"])} className={`${size.includes("XL")?"bg-indigo-200":"bg-slate-200"}  hover:bg-slate-300 px-3 py-1 cursor-pointer`}>
              <p>XL</p>
            </div>
            <div onClick={()=>setSize(prev=>prev.includes("XXL")?prev.filter(item=>item!=="XXL"):[...prev,"XXL"])} className={`${size.includes("XXL")?"bg-indigo-200":"bg-slate-200"}  hover:bg-slate-300 px-3 py-1 cursor-pointer`}>
              <p>XXL</p>
            </div>            

          </div>
        </div>        
      </div>

    <div className='flex gap-2 mt-2'>
      <input onChange={()=>setBestSeller(prev=>!prev)} checked={bestseller} type="checkbox" id='bestseller'   />
      <label className='cursor-pointer ' htmlFor="bestseller">Add to Bestseller</label>
    </div>

    <button className='w-28 py-3 mt-4 bg-black text-white' type='submit'>Add</button>

    </form>
  )
}

export default Add