import React from 'react'

const NewsletterBox = () => {

    const onSubmitHandler=(e)=>{
        e.preventDefault()

    }
  return (
    <div className="text-center">
        <p className='font-medium text-xl text-gray-700'>Subscribe now and get 20% OFF</p>
        <p className="text-gray-600 mt-3">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Expedita, repudiandae!
        </p>

        <form onSubmit={onSubmitHandler} action="" className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-6'>
            <input type="text" className="w-full outline-none sm:flex-1" placeholder='Enter your Email' required />
            <button type='submit' className='bg-black text-white text-xs py-4 px-10'>SUBSCRIBE</button>
        </form>
    </div>
  )
}

export default NewsletterBox