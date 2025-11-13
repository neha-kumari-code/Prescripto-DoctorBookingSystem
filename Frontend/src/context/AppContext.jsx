import React, { createContext, useContext } from 'react'
import axios from 'axios'
import {toast} from 'react-toastify'
import { useState } from 'react'
import { useEffect } from 'react'
 export const  AppContext=createContext()
const AppContextProvider = (props) => {
    const [doctors,setDoctors]=useState([])
    const currencySymbol='$'
    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const [token,setToken]=useState(localStorage.getItem('token')?localStorage.getItem('token'):false)
    const [userData,setUserData]=useState(false)
     const getDoctorsData=async()=>{
    try {
      const {data}=await axios.get(backendUrl+'/api/doctor/list')
      if(data.success){
        setDoctors(data.doctors)
        // console.log(data.doctors)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
        return toast.error(error.message)
    }
  }
  const loadUserProfileData=async()=>{
    try {
      const {data}=await axios.post(backendUrl+'/api/user/get-profile',{},{headers:{token}})
      if(data.success){
        setUserData(data.userData)
      }else{
         toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
  useEffect(()=>{
    getDoctorsData()
  },[])
useEffect(()=>{
  if(token){
    loadUserProfileData()
  }else{
    // when logout
    //clear all data
    setUserData(false)
  }
},[token])
    const value={
        doctors,
        getDoctorsData,
        currencySymbol,
        backendUrl,
        token,
        setToken,
        userData,
        setUserData,
        loadUserProfileData
    }
  return (
    <AppContext.Provider value={value}>
        {props.children}
    </AppContext.Provider>
  )
}
export default AppContextProvider