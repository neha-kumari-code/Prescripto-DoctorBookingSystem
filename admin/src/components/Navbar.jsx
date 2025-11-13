import React, { useContext } from 'react'
import { assests } from '../assets/assests'
import { AdminContext } from '../context/AdminContext'
import Login from '../pages/Login'
import { useNavigate } from 'react-router-dom'
import { DoctorContext } from '../context/DoctorContext'

const Navbar = () => {
    const {aToken,setAToken} =useContext(AdminContext)
    const {dToken,setDToken}=useContext(DoctorContext)
    const navigate=useNavigate()
    const logoutHandler=()=>{
        navigate('/')
       aToken && localStorage.removeItem('aToken')
       aToken && setAToken('')
       dToken && localStorage.removeItem('dToken')
       dToken && setDToken('')
    }
  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
        <div className='flex items-center gap-2 text-s'>
        <img className='w-30 sm:w-40 cursor-pointer' src={assests.admin_logo} alt="" />
        <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600'>{aToken?'Admin':'Doctor'}</p>
        </div>
        <button onClick={logoutHandler} className='bg-blue-400 text-white text-sm px-10 py-2 rounded-full'>Logout</button>
    </div>
  )
}

export default Navbar