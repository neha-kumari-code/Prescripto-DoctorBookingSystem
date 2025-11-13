import React, { useContext, useEffect, useState } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'
const DoctorProfile = () => {
  const {dToken,backendUrl, profileData,setProfileData,getProfileData}=useContext(DoctorContext)
  const {currency}=useContext(AppContext)
  const [isEdit,setIsEdit]=useState(false)
  const updateProfileData=async()=>{
    try {
      // const updatedData={
      //   fees:profileData.fees,
      //   address:profileData.address,
      //   available:profileData.available
      // } 
      // upr wale trike se v kr ke updatedData ko send kr skte the
      const {data}=await axios.post(backendUrl+'/api/doctor/update-profile',profileData,{headers:{dToken}})
      if(data.success){
        setIsEdit(false)
        toast.success(data.message)
       await getProfileData()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
  useEffect(()=>{
    if(dToken){
      getProfileData()
    }
  },[dToken])
  return profileData && (
    <div>
      <div className='flex  flex-col gap-4 m-5'>
        <div>
          <img className='bg-blue-500/80 w-full sm:max-w-64 rounded-lg' src={profileData.image} alt="" />
        </div>
       
        <div className='flex-1 border border-stone-100 rounded-lg p-8 py-7 bg-white'>
           {/*-----doc info: name,degree, experience--- */}
          <p className='flex items-center gap-2 text-3xl font-medium text-gray-700'>{profileData.name}</p>
          <div className='flex items-center gap-2 mt-1 text-gray-600'>
            <p>{profileData.degree}-{profileData.speciality}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>{profileData.experience}</button>
          </div>
          {/*-----doctor about----- */}

          <div>
            <p className='flex items-center gap-1 text-sm font-medium text-natural-800 mt-3'>About:</p>
            <p className='text-sm text-gray-600 max-w-[700px] mt-1'>{profileData.about}</p>
          </div>

          <p className='text-gray-600 font-medium mt-4'>
            Appointment Fees: <span className='text-gray-800'>{currency} {isEdit? <input type="number" value={profileData.fees} onChange={(e)=>setProfileData(prev=>({...prev,fees:e.target.value}))} /> : profileData.fees}</span>
          </p>

          <div className='flex gap-2 py-2'>
            <p>Address:</p>
            <p className='text-sm'>
              {isEdit? <input type="text" value={profileData.address.line1} onChange={(e)=>setProfileData(prev=>({...prev,address:{...prev.address,line1:e.target.value}}))} /> : profileData.address.line1}
              <br />
             {isEdit? <input type="text" value={profileData.address.line2} onChange={(e)=>setProfileData(prev=>({...prev,address:{...prev.address,line2:e.target.value}}))} /> : profileData.address.line2}
            </p>
          </div>

          <div className='flex gap-1 pt-2'>
            <input onChange={()=>isEdit && setProfileData(prev=>({...prev,available:!prev.available}))} checked={profileData.available} type="checkbox" name="" id="" />
            <label htmlFor="">Available</label>
          </div>

          {
            isEdit
            ? <button onClick={updateProfileData} className='px-4 py-1 border border-blue-500 text-sm rounded-full mt-5 hover:bg-blue-500 hover:text-white transition-all'>Save</button>
            : <button onClick={()=>setIsEdit(true)} className='px-4 py-1 border border-blue-500 text-sm rounded-full mt-5 hover:bg-blue-500 hover:text-white transition-all'>Edit</button>

          }
        </div>
      </div>
    </div>
  )
}
export default DoctorProfile