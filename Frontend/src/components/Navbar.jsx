import React, { useState } from 'react'
import {assets} from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
const Navbar = () => {
  const navigate=useNavigate();
  function handleclick(){
    navigate('/login')
  }
  const {token,setToken,userData}=useContext(AppContext)
  const [showMenu,setshowMenu]=useState(false)
  const logout=()=>{
    setToken(false)
    localStorage.removeItem('token')
  }
  return (
    <div className='h-1.5 text-sm flex items-center justify-between p-4 m-5 border-b border-b-gray-200'>
        <div onClick={()=>navigate('/')}>
            <img className='cursor-pointer' src={assets.logo}/>
        </div>
        <div>
            <ul className='hidden md:flex items-start gap-5 font-medium'>
              <NavLink to='/'>
                <li>HOME</li>
                <hr className='border-none outline-none bg-amber-200 h-0.5 m-auto hidden'/>
              </NavLink>
              <NavLink to='/doctors'>
                <li>ALL DOCTORS</li>
                <hr className='border-none outline-none bg-amber-200 h-0.5   m-auto hidden'/>
              </NavLink>
              <NavLink to='/about'>
                <li>ABOUT</li>
                <hr className='border-none outline-none bg-amber-200 h-0.5  m-auto hidden'/>
              </NavLink>
              <NavLink to='/contact'>
                <li>CONTACT</li>
                <hr className='border-none outline-none bg-amber-200 h-0.5 m-auto hidden'/>
              </NavLink>
            </ul>
        </div>
        <div className='flex'>
          {
            token && userData
            ?<div className='flex items-center gap-2 cursor-pointer group relative'>
              <img className='rounded-full w-7 border border-gray-400' src={userData.image}/>
              <img className='w-4 h-4' src={assets.dropdownIcon}/>
              <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-500 hidden group-hover:block '>
                <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                <p onClick={()=>navigate('/my-profile')} className='hover:text-black'>My Profile</p>
                <p onClick={()=>navigate('/my-appointments')} className='hover:text-black'>My Appointment</p>
                <p onClick={logout} className='hover:text-black'>logout</p>
                </div>
              </div>
            </div>
            :<button onClick={handleclick} className='bg-blue-500 rounded-full text-white px-3 py-1.5  hidden md:block'>create account</button>
          }
          <img onClick={()=>setshowMenu(true)} className='w-6 md:hidden' src={assets.menu} alt="" />
          {/*----------mobile menu-------- */}
          <div className={`${showMenu? ' fixed w-full':'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
            <div className='flex items-center justify-between px-5 py-6'>
              <img className='w-36' src={assets.logo} alt="" />
              <img className='w-7' onClick={()=>setshowMenu(false)} src={assets.cross} alt="" />
            </div>
            <ul className='flex flex-col items-center font-medium text-lg gap-2 mt-5 px-5'>
             <NavLink  onClick={()=>setshowMenu(false)} to='/'> <p className='px-4 py-2 rounded full inline-block'> HOME </p></NavLink>
             <NavLink  onClick={()=>setshowMenu(false)} to='/doctors'><p className='px-4 py-2 rounded full inline-block'>ALL DOCTORS </p></NavLink>
             <NavLink  onClick={()=>setshowMenu(false)} to='/about'><p className='px-4 py-2 rounded full inline-block'>ABOUT </p></NavLink>
             <NavLink  onClick={()=>setshowMenu(false)} to='/contact'><p className='px-4 py-2 rounded full inline-block'>CONTACT </p></NavLink>
            </ul>
          </div>
        </div>
    </div>
  )
}

export default Navbar