import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className="flex flex-col sm:grid grid-cols-[3fr_3fr_1fr] gap-14 my-10 mt-40 text-sm">
            <div>
                <img src={assets.logo} alt="" className='mb-5 w-32'/>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse similique ex repellat repudiandae provident amet nesciunt non recusandae dolorum cupiditate?</p>
            </div>
            <div>
                <p className="text-xl font-medium  mb-5">Company</p>
                <ul className='flex flex-col gap-1 text-gray-700'>
                    <li>Home</li>
                    <li>Delivery</li>
                    <li>About Us</li>
                    <li>Privacy Policy</li>

                </ul>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>
                    Get In Touch
                </p>
                    <ul className='flex flex-col gap-1 text-gray-700'>
                        <li>+12 1234567890</li>
                        <li>Ronit@gmail.com</li>
                    </ul>
            </div>
        </div>

        <div>
            <hr />
            <p className='py-5 text-sm text-center'> Copyright 2025@ forever.com - All Rights Reserved</p>
        </div>
    </div>
  )
}

export default Footer