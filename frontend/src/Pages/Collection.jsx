import React, { useContext, useState,useEffect } from "react";
import { ShopContext } from "../context/shopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItems from "../components/ProductItems";

const Collection = () => {
  const {products,search,showSearch}=useContext(ShopContext)
  const [showFilter,setShowFilter]=useState(false)
  const [filterProducts,setFilterProducts]=useState([])
  const [category,setCategory]=useState([])
  const [subCategory,setSubcategory]=useState([])
  const [sortType,setSortType]=useState('Relevent')
  


  const toggleCategory=(e)=>{
    if(category.includes(e.target.value)){
      setCategory(prev=>prev.filter(item=>item!==e.target.value))
    }
    else{
      setCategory(prev=>[...prev,e.target.value])
    }

  }

  const toggleSubCategory=(e)=>{
    if(subCategory.includes(e.target.value)){
      setSubcategory(prev=>prev.filter(item=>item!==e.target.value))
    }
    else{
      setSubcategory(prev=>[...prev,e.target.value])
    }

  }

  /Filter/ 

  const applyFilter=()=>{
    let productCopy=products.slice()

    if(search && showSearch){
      productCopy=productCopy.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase()))
    }
    if(category.length>0){
      productCopy=productCopy.filter(item=>category.includes(item.category))
    }
    if(subCategory.length>0){
      productCopy=productCopy.filter(item=>subCategory.includes(item.subCategory))

    }
    setFilterProducts(productCopy)
  }


  /Sort Products/ 

  const sortProducts=()=>{
    let fpCopy=filterProducts.slice()
    switch(sortType){
      case 'low-high':
        setFilterProducts(fpCopy.sort((a,b)=>(a.price-b.price)))
        break;
      case 'high-low':
        setFilterProducts(fpCopy.sort((a,b)=>(b.price-a.price)))
        break;
      default:
        applyFilter();
        break;
    }
  }




  useEffect(()=>{
    setFilterProducts(products)
  },[])
  useEffect(()=>{
    applyFilter()
  },[category,subCategory,search,showSearch])

  useEffect(()=>{
    sortProducts()
  },[sortType])

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">

    {/* Filter options */}
    <div className="min-w-60">
      <p onClick={()=>setShowFilter(!showFilter)} className="my-2 flex items-center text-xl gap-2 cursor-pointer">Filters
        <img src={assets.dropdown_icon} className={`h-2 sm:hidden  ${showFilter?'rotate-90': ''}`} alt="" />
      </p>

      {/* Category */}
      <div className={`border border-gray-400 pl-5 py-3 mt-6 ${showFilter?'':'hidden'} sm:block`}>
        <p className="mb-3 text-sm font-medium">Categories</p>
        <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
          <p className="flex gap-2">
            <input type="checkbox" onChange={toggleCategory} className="w-3" value={'Men'}/>Men
          </p>
          <p className="flex gap-2">
            <input type="checkbox" onChange={toggleCategory} className="w-3" value={'Women'}/>Women
          </p>
          <p className="flex gap-2">
            <input type="checkbox" onChange={toggleCategory} className="w-3" value={'Kids'}/>Kids
          </p>

        </div>
      </div>

      {/* SubCategory */}
      <div className={`border border-gray-400 pl-5 py-3 mt-6 ${showFilter?'':'hidden'} sm:block`}>
        <p className="mb-3 text-sm font-medium">Type</p>
        <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
          <p className="flex gap-2">
            <input type="checkbox"  className="w-3" onChange={toggleSubCategory} value={'Topwear'}/>Top Wear
          </p>
          <p className="flex gap-2">
            <input type="checkbox"  className="w-3" onChange={toggleSubCategory} value={'Bottomwear'}/>Bottom Wear
          </p>
          <p className="flex gap-2">
            <input type="checkbox"  className="w-3" onChange={toggleSubCategory} value={'Winterwear'}/>Winter Wear
          </p>

        </div>
      </div>



    </div>


      {/* Right Side */}
      
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4 ">
          <Title text1={'All'} text2={'Products'}/>
          {/* Sort */}

          <select onChange={(e)=>(setSortType(e.target.value))} className="border border-gray-300 p-2 text-sm">
            <option value={'Relevent'} onChange={sortProducts}>Sort by:Relevance</option>
            <option value={'low-high'} onChange={sortProducts}>Sort by:Low to High</option>
            <option value={'high-low'} onChange={sortProducts}>Sort by:High to Low</option>
          </select>
        </div>
        {/* Map Products */}
        <div className="grid grid-col-2 sm:grid-cols-4 md:grid-col-4 lg:grid-col-4 gap-2 gap-y-6">
          {filterProducts.map((item,index)=>(
            <ProductItems key={index} id={item._id} name={item.name} price={item.price} image={item.image}/>

          ))}
        </div>
      </div>   


    
      
    </div>
  );
};

export default Collection;