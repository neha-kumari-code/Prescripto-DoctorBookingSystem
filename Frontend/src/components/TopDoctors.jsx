import React, { useContext } from 'react'
import AppContextProvider from '../context/AppContext.jsx'
import { useNavigate } from 'react-router-dom'
import  {AppContext}  from '../context/AppContext.jsx'
const TopDoctors = () => {
    const navigate=useNavigate()
    const {doctors}=useContext(AppContext)
    console.log(doctors)
    console.log("A")
  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
        
            <h3 className='text-2xl font-medium'>Top Doctors to Book</h3>
            <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors.</p>
      
        <div className='w-full h-150 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
            
                {doctors.slice(0,10).map((doctor,Idx)=>(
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
        <button onClick={()=>{navigate('/doctors'); scrollTo(0,0)}} className='bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10 cursor-pointer'>more</button>
    </div>
  )
}

export default TopDoctors