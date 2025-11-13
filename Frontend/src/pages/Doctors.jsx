import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
const Doctors = () => {
  const navigate=useNavigate()
  const {doctors}=useContext(AppContext)
  const {speciality}=useParams()
  // mai
 const [showFilter,setShowfilter]=useState(false)
  const [filterDoc,setFilterDoc]=useState([])
  const fillDocArray=()=>{
    if(speciality){
      setFilterDoc(doctors.filter((doc)=>doc.speciality==speciality))
    }else{
      setFilterDoc(doctors)
    }
  }
  useEffect(()=>{
    fillDocArray()
  },[doctors,speciality])
  return (
   <div>
     <p className='text-gray-600'>Browse through the doctors specialist.</p>
     <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
      <button className={`py-1 px-3 border rouded text-sm transition-all sm:hidden ${showFilter? 'bg-blue-500 text-white':''}`} onClick={()=>setShowfilter((prev)=>!prev)}>Filter</button>
       <div className={ ` flex-col text-sm gap-4 text-gray-600 ${showFilter?'flex':'hidden sm:flex'}`}>
        <p onClick={()=>speciality==='GeneralPhysician'? navigate('/doctors'):navigate('/doctors/GeneralPhysician')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="GeneralPhysician"?"bg-indigo-100 text-black":"" }`}>General physician</p>
        <p onClick={()=>speciality==='Gynecologist'? navigate('/doctors'):navigate('/doctors/Gynecologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Gynecologist"?"bg-indigo-100 text-black":"" }`}>Gynecologist</p>
        <p onClick={()=>speciality==='Dermatologist'? navigate('/doctors'):navigate('/doctors/Dermatologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Dermatologist"?"bg-indigo-100 text-black":"" }`}>Dermatologist</p>
        <p onClick={()=>speciality==='Pediatricians'? navigate('/doctors'):navigate('/doctors/Pediatricians')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Pediatricians"?"bg-indigo-100 text-black":"" }`}>Pediatricians</p>
        <p onClick={()=>speciality==='Neurologist'? navigate('/doctors'):navigate('/doctors/Neurologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Neurologist"?"bg-indigo-100 text-black":"" }`}>Neurologist</p>
        <p onClick={()=>speciality==='Gastroenterologist'? navigate('/doctors'):navigate('/doctors/Gastroenterologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Gastroenterologist"?"bg-indigo-100 text-black":"" }`}>Gastroenterologist</p>
      </div>
      
     
      <div className='w-full grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4 gap-y-6'>
        {
          filterDoc.map((doctor,Idx)=>(
                    <div onClick={()=>navigate(`/appointment/${doctor._id}`)} className='border border-blue-200  rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={Idx}>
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
    </div>
  )
}

export default Doctors