import React, { useContext, useState } from 'react'
import {assests} from '../../assets/assests.js'
import {toast} from 'react-toastify'
import axios from 'axios'
import { AdminContext } from '../../context/AdminContext.jsx'
const AddDoctor = () => {
    const [docImg,setDocImg]=useState(false)
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [experience,setExperience]=useState('1 Year')
    const [fees,setFees]=useState(0)
    const [speciality,setSpeciality]=useState('General physician')
    const [degree,setDegree]=useState('')
    const [address1,setAddress1]=useState('')
    const [address2,setAddress2]=useState('')
    const [about,setAbout]=useState('')
    const {aToken,backendUrl}=useContext(AdminContext)
    const onSubmitHandler=async(e)=>{
        e.preventDefault();
        try {
            if(!docImg){
                return toast.error('image not selected')
            }
            const formData=new FormData()
            formData.append('image',docImg)
            formData.append('name',name)
            formData.append('email',email)
            formData.append('password',password)
            formData.append('experience',experience)
            formData.append('speciality',speciality)
            formData.append('degree',degree)
            formData.append('address',JSON.stringify({line1:address1,line2:address2}))
            formData.append('about',about)
            formData.append('fees',Number(fees))
            //console log form data
            // formData.forEach((value,key)=>{
            //     console.log(`${key}:${value}`)
            // })
            const {data}=await axios.post(backendUrl+'/api/admin/add-doctor',formData,{
                headers:{aToken}
            })
            if(data.success){
                 toast.success(data.message)
                //reset all values
                setDocImg(false)
                setName('')
                setEmail('')
                setPassword('')
                setFees(0)
                setDegree('')
                setAddress1('')
                setAddress2('')
                setAbout('')
            }else{
                return toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
            console.log(error)
        }
    }
  return (
    <form action="" className='m-5 w-full' onSubmit={onSubmitHandler}>
        <p className='mb-3 text-lg font-medium'>Add Doctor</p>
        <div className='bg-white px-8 py-8 border rounded max-w-4xl max-h-[80vh] overflow-y-scroll'>
            <div className='flex items-center gap-4 mb-8 text-gray-500'>
                <label htmlFor="doc-img">
                    <img  className='w-16 bg-gray-100 rounded-full cursor-pointer' src={docImg?URL.createObjectURL(docImg):assests.upload_area} alt="" />
                </label>
                <input onChange={(e)=>setDocImg(e.target.files[0])} type="file" id="doc-img" className='hidden' />
                <p>Upload doctor <br /> picture</p>
            </div>
            <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>
                <div className='w-full lg:flex-1 flex flex-col gap-4'>
                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Doctor Name</p>
                        <input value={name} onChange={(e)=>setName(e.target.value)} className='border rounded px-3 py-2' type="text" placeholder='Name' required />
                    </div>
                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Doctor email</p>
                        <input value={email} onChange={(e)=>setEmail(e.target.value)} className='border rounded px-3 py-2' type="email" placeholder='email' required />
                    </div>
                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Doctor password</p>
                        <input value={password} onChange={(e)=>setPassword(e.target.value)} className='border rounded px-3 py-2' type="password" placeholder='password' required />
                    </div>
                     <div className='flex-1 flex flex-col gap-1'>
                        <p>Experience</p>
                        <select value={experience} onChange={(e)=>setExperience(e.target.value)} className='border rounded px-3 py-2' name="" id="">
                        <option value="1 Year">1 Year</option>
                        <option value="2 Year">2 Year</option>
                        <option value="3 Year">3 Year</option>
                        <option value="4 Year">4 Year</option>
                        <option value="5 Year">5 Year</option>
                        <option value="6 Year">6 Year</option>
                        <option value="7 Year">7 Year</option>
                        <option value="8 Year">8 Year</option>
                        <option value="9 Year">9 Year</option>
                        <option value="10 Year">10 Year</option>
                        </select>
                    </div>
                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Fees</p>
                        <input value={fees} onChange={(e)=>setFees(e.target.value)} className='border rounded px-3 py-2' type="number" placeholder='fees' required />
                    </div>
                </div>
                <div className='w-full lg:flex-1 flex flex-col gap-4'>

                    
                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Speciality</p>
                        <select value={speciality} onChange={(e)=>setSpeciality(e.target.value)} className='border rounded px-3 py-2' name="" id="">
                            <option value="General physician">General physician</option>
                            <option value="Gynecologist">Gynecologist</option>
                            <option value="Dermatologist">Dermatologist</option>
                            <option value="Pediatricians">Pediatricians</option>
                            <option value="Neurologist">Neurologist</option>
                            <option value="Gastroenterologist">Gastroenterologist</option>
                        </select>
                    </div>
                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Education</p>
                        <input value={degree} onChange={(e)=>setDegree(e.target.value)} className='border rounded px-3 py-2' type="text" placeholder='Education' required />
                    </div>
                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Address</p>
                        <input value={address1} onChange={(e)=>setAddress1(e.target.value)} className='border rounded px-3 py-2' type="text" placeholder='address 1' required />
                        <input value={address2} onChange={(e)=>setAddress2(e.target.value)} className='border rounded px-3 py-2' type="text" placeholder='address 2' required />
                    </div>
            </div>
                </div>
                    <div>
                        <p className='mt-4 mb-2'>About Doctor</p>
                        <textarea value={about} onChange={(e)=>setAbout(e.target.value)} className='w-full px-4 pt-2 border rounded' name="" id="" placeholder='write about doctor' rows={5} required ></textarea>
                    </div>
                    <button type='submit' className='bg-blue-500 px-10 py-3 mt-4 text-white rounded-full'>Add Doctor</button>
            </div>
        
    </form>
  )
}

export default AddDoctor