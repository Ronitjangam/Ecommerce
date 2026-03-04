import React, { useState } from 'react'
import { backendURL } from '../App'
import axios from "axios";
import { toast } from 'react-toastify';




const Login = ({setToken}) => {


    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const onSubmitHandler=async(e)=>{
        try {
            e.preventDefault()

            const response=await axios.post(backendURL+'api/user/admin',{email,password})
            if(response.data.success){
                setToken(response.data.token)

            }
            else{
                toast.error(response.data.message)
            }
            
            
        } catch (error) {
            console.log("Error:", error.response?.data || error.message);
            toast.error(error.message)
        }
    }
    return (
        <div className='min-h-screen flex justify-center items-center w-full'>
            <div className='bg-white shadow-md rounded-lg px-8 py-6 max-w-md'>

                <h1 className='text-2xl font-bold mb-5'>Admin Panel</h1>
                    <form onSubmit={onSubmitHandler}>
                        <div className='mb-3 min-w-72'>
                            <p className='text-sm font-medium text-gray-700 mb-2'>Email</p>
                            <input onChange={(e)=>setEmail(e.target.value)} className='rounded w-full py-2 px-3 border border-gray-400 outline-none' type="email" placeholder='Enter your Email' required/>
                        </div>
                        <div className='mb-3 min-w-72'>
                            <p className='text-sm font-medium text-gray-700 mb-2'>Password</p>
                            <input onChange={(e)=>setPassword(e.target.value)} className='rounded w-full py-2 px-3 border border-gray-400 outline-none' type="password" placeholder='Enter your Password' required/>
                        </div>
                        <button className='mt-4 w-full px-4 py-2 bg-black text-white rounded-md'>Login</button>
                    </form>
            </div>
        </div>
    )
}

export default Login