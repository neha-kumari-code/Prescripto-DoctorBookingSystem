import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'
import userModel from '../models/userModel.js'
// api for add doctor
const addDoctor=async (req,res)=>{
    try {
        const {name,email,password,speciality,degree,experience,about,fees,address}=req.body
        const imageFile=req.file
        console.log(password)
        if(!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address){
            return res.json({
                success:false,
                message:"missing details"
            })
        }

        // validating email
        if(! validator.isEmail(email)){
            return res.json({
                success:false,
                message:"enter a valid email"
            })
        }

        // validating password
        console.log(password)
         if( password.length<8){
            return res.json({
                success:false,
                message:"enter a strong password"
            })
        }
        
        const salt=await bcrypt.genSalt(10)
        const hashedPassword=await bcrypt.hash(password,salt)

        // adding image to cloud
        const imageUpload=await cloudinary.uploader.upload(imageFile.path,{resource_type:"image"})
        // in imageUpload variable we get an image link/url
        const imageUrl=imageUpload.secure_url

        // database me store krne jaa rhe h iss data ko
        const doctorData={
            name,
            email,
            image:imageUrl,
            password:hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            address:JSON.parse(address),
            date:Date.now()
        }
        const newDoctor=new doctorModel(doctorData);
        newDoctor.save(); //stores the document in MongoDB.
        return res.json({
            success:true,
            message:"doctor added"
        })
    } catch (error)
     {
        console.log(error);
         return res.json({
            success:false,
            message:error.message
        })
    }
}

// api for admin login
const loginAdmin=async(req,res)=>{
    try {
        const {email,password}=req.body
        if(email===process.env.ADMIN_EMAIL && password===process.env.ADMIN_PASSWORD){
            const token=jwt.sign(email+password,process.env.JWT_SECRET)
           return res.json({
                success:true,
                token
            })
        }else{
             return res.json({
                success:false,
                message:"invalid credentials"
            })
        }
    } catch (error) {
       return res.json({
            success:false,
            message:error.message
        }) 
    }
}
// api for all doctor list for admin panel
const allDoctors=async(req,res)=>{
    try {
        const doctors=await doctorModel.find({}).select('-password')
        //doctorModel.find({}) → fetches all documents from the doctorModel collection (since the filter {} is empty).
        // by this line doctors will be the array of all doctors without their password field
        return res.json({
            success:true,
            doctors
        })
    } catch (error) {
        return res.json({
            success:false,
            message:error.message
        })
    }
}
//API TO GET ALL APPOINTMENTS
const appointmentsAdmin=async(req,res)=>{
    try {
        const appointments=await appointmentModel.find({})
        return res.json({
            success:true,
            appointments
        })
    } catch (error) {
        return res.json({
            success:false,
            message:error.message
        })
    }
}
// api for appointment cancellation
const appointmentCancel=async(req,res)=>{
    try {
        const {appointmentId}=req.body
       const appointment=await appointmentModel.findById(appointmentId)

       await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})
       // delete this slot time from doctorModel
       const {docId,slotDate,slotTime}=appointment
       const doctorData=await doctorModel.findById(docId)
       const {slots_booked}=doctorData
       slots_booked[slotDate]=slots_booked[slotDate].filter(e=>e!==slotTime)
       await doctorModel.findByIdAndUpdate(docId,{slots_booked})
       return res.json({
        success:true,
        message:'Appointment cancelled'
       })

    } catch (error) {
         return res.json({
            success:false,
            message:error.message
        })
    }
}
// api for  dashboard for admin panel
const adminDashboard=async(req,res)=>{
    try {
        const users=await userModel.find({})
        const doctors=await doctorModel.find({})
        const appointments=await appointmentModel.find({})
        const dashData={
            doctors:doctors.length,
            appointments:appointments.length,
            patients:users.length,
            latestAppointment:appointments.reverse().slice(0,5)
        }
        return res.json({
            success:true,
            dashData
        })
    } catch (error) {
         return res.json({
            success:false,
            message:error.message
        })
    }
}
export {addDoctor,loginAdmin,allDoctors,appointmentsAdmin,appointmentCancel,adminDashboard}