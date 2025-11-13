import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({docId,speciality}) => {
    const {doctors}=useContext(AppContext)
    const navigate=useNavigate()
    const [relDoc,setRelDoc]=useState([])
    useEffect(()=>{
        if(doctors.length>0 && speciality){
            const doctorData= doctors.filter((doc)=>doc.speciality===speciality && doc._id!=docId)
             setRelDoc(doctorData)
        }
       
    },[doctors,docId,speciality])
  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
        
            <h3 className='text-2xl font-medium'>Related Doctors</h3>
            <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors.</p>
      
        <div className='w-full h-90 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
            {
               relDoc.slice(0,5).map((doctor,Idx)=>(
                    <div onClick={()=>{navigate(`/appointment/${doctor._id}`); scrollTo(0,0)}} className='border border-blue-200  rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={Idx}>
                        <img className='bg-blue-50 w-full h-2/3' src={doctor.image} alt="" />
                        <div className='p-4'>
                           <div className={`flex items-center gap-2 text-sm text-center ${doctor.available? 'text-green-500':'text-gray-500'}`}>
                                <p className={`w-2 h-2 ${doctor.available ? 'bg-green-500':'bg-gray-500'} rounded-full`}></p><p>{doctor.available ? "Available" :"Not Available"}</p>
                            </div>
                            <div>
                            <p>{doctor.name}</p>
                           <p>{doctor.speciality}</p>
                            </div>
                        </div>
                        
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default RelatedDoctors