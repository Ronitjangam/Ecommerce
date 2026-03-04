import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 border-t">
        <Title text1={'Contact'} text2={'Us'}/>
      </div>

      <div className="my-10 flex flex-col justify-center sm:flex-row gap-10 mb-18">
        <img src={assets.contact_img} className='w-full max-w-[480px]' alt="" />
        <div className="flex flex-col justify-center item-start gap-5">
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>54497,Willaim Street <br/>Chicago,USA</p>
          <p className='text-gray-400'>+1 1234567890</p>
          <p className='text-gray-400'>admin@forever.com</p>
          <p className='text-gray-400'>Careers@forever.com</p>

          <p className='font-semibold text-xl text-gray-600'>Careers</p>
          <p className='text-gray-400'>Learn more about us and job Openings</p>
          <button className='px-10 py-3 border border-black hover:bg-black hover:text-white transition duration-500'>Explore Jobs</button>

        </div>
      </div>
      <NewsletterBox/>
    </div>
  )
}

export default Contact