import React, { useState } from 'react'
import axios from 'axios'
import {toast} from 'react-toastify'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
const Login = () => {
  const navigate=useNavigate()
  const {backendUrl,token,setToken}=useContext(AppContext)
  const [state,setState]=useState('Sign Up')
  const [email,setEmail]=useState('')
  const [name,setName]=useState('')
  const [password,setPassword]=useState('')
  const onSubmitHandler=async(event)=>{
    event.preventDefault()
    try {
      if(state==='Sign Up'){
          const {data}=await axios.post(backendUrl+'/api/user/register',{name,email,password})
          if(data.success){
            localStorage.setItem('token',data.token)
            setToken(data.token)
              return toast.success(data.message)
          }else{
             return toast.error(data.message)
          }
    }else{
         const {data}=await axios.post(backendUrl+'/api/user/login',{email,password})
          if(data.success){
            localStorage.setItem('token',data.token)
            setToken(data.token)
              return toast.success(data.message)
          }else{
             return toast.error(data.message)
          }
    }
    } catch (error) {
      return toast.error(error.message)
    }
  }
  useEffect(()=>{
    if(token){
      navigate('/')
    }
  },[token])
  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-center p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
        <p className='text-2xl font-semibold'>{state==='Sign Up' ? "Create Account" : "Login"}</p>
        <p>Please {state==='Sign Up' ? "sign up" : "log in"} to book appointment</p>
        {
          state==='Sign Up' && <div className='w-full'>
          <p>Full Name</p>
          <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="text" value={name} onChange={(e)=>setName(e.target.value)} />
        </div>
        }
        
        <div className='w-full'>
          <p>Email</p>
          <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="text" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div className='w-full'>
          <p>Password</p>
          <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="text" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button type='submit' className='bg-blue-500 text-white w-full py-2 rounded-md text-base'>{state==='Sign Up' ? "Create Account" : "Login"}</button>
        {
          state==='Sign Up'?
          <p>Already have an account? <span onClick={()=>setState('Login')} className='text-blue-500 underline cursor-pointer'>Login here</span> </p>
          :
          <p>create a new account? <span onClick={()=>setState('Sign Up')} className='text-blue-500 underline cursor-pointer'>click here</span></p>
        }
      </div>
    </form>
  )
}

export default Login