import doctorModel from "../models/doctorModel.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import appointmentModel from "../models/appointmentModel.js"
const changeAvailability=async(req,res)=>{
    try {
         const {docId}=req.body
    const docData=await doctorModel.findById(docId)
    await doctorModel.findByIdAndUpdate(docId,{available:!docData.available})
    return res.json({
             success:true,
            message:'availability change'
    })
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:error.message
        })
    }

}
const doctorList=async(req,res)=>{
    try {
        const doctors=await doctorModel.find({}).select(['-password','-email'])
    return res.json({
        success:true,
        doctors
    }) 
    } catch (error) {
         console.log(error)
        res.json({
            success:false,
            message:error.message
        })
    }
}
// api for doctor login
const doctorLogin=async(req,res)=>{
    try {
        const {email,password}=req.body
        if(!email || !password){
            return res.json({
                success:true,
                message:'missing details'
            })
        }
        const doctor=await doctorModel.findOne({email})
        if(!doctor){
             return res.json({
                success:false,
                message:'Invalid Credentials'
            })
        }
       
        // agr email present h to ab password check kro
        const isMatch=await bcrypt.compare(password,doctor.password)
        if(isMatch){
        // agr password match kr gya to token bna kr send kr do
        const token=jwt.sign({id:doctor._id},process.env.JWT_SECRET)
            return res.json({
                success:true,
                token
            })
        }else{
            return res.json({
                success:false,
                message:'password incorrect'
            })
        }
       
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:error.message
        }) 
    }
}
// api to get all appointments of a particular doctor
const getDocAppointments=async(req,res)=>{
    try {
        const {docId}=req.body
        const appointments=await appointmentModel.find({docId})
        return res.json({
            success:true,
            appointments
        })
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:error.message
        })  
    }
}
// api to mark appointment complete
const appointmentComplete=async(req,res)=>{
    try {
        const {docId,appointmentId}=req.body
        const appointmentData=await appointmentModel.findById(appointmentId)
        if(appointmentData && appointmentData.docId==docId){
            await appointmentModel.findByIdAndUpdate(appointmentId,{isCompleted:true})
            return res.json({
                success:true,
                message:'appointment completed'
            })
        }else{
             return res.json({
                success:false,
                message:'mark failed'
            })
        }
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:error.message
        }) 
    }
}

// api to cancel appointment for doctor panel
const appointmentCancel=async(req,res)=>{
    try {
        const {docId,appointmentId}=req.body
        const appointmentData=await appointmentModel.findById(appointmentId)
        if(appointmentData && appointmentData.docId==docId){
            await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})
            return res.json({
                success:true,
                message:'appointment cancelled'
            })
        }else{
             return res.json({
                success:false,
                message:'cancellation failed'
            })
        }
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:error.message
        }) 
    }
}
// api to get dashboard data
const doctorDashboard=async(req,res)=>{
    try {
        const {docId}=req.body
        const appointments=await appointmentModel.find({docId})
        let earnings=0;
        appointments.map((item)=>{
            if(item.isCompleted || item.payment){
                earnings+=item.amount
            }
        })

        let patients=[]
        appointments.map((item)=>{
            if(!patients.includes(item.userId)){
                patients.push(item.userId)
            }
        })
        const dashData={
            earnings,
            patients:patients.length,
            appointments:appointments.length,
            latestAppointments:appointments.reverse().slice(0,5)
        }
        return res.json({
            success:true,
            dashData
        })
      } catch (error) {
         console.log(error)
        res.json({
            success:false,
            message:error.message
        }) 
    }
}
// api for doctor profile
const doctorProfile=async(req,res)=>{
    try {
        const {docId}=req.body
        const profileData=await doctorModel.findById(docId).select('-password')
        return res.json({
            success:true,
            profileData
        })
    } catch (error) {
         console.log(error)
        res.json({
            success:false,
            message:error.message
        }) 
    }
}
// to update doctor profile
const updateProfile=async(req,res)=>{
    try {
        const {docId,fees,address,available}=req.body
        await doctorModel.findByIdAndUpdate(docId,{fees,address,available})
        return res.json({
            success:true,
            message:'Profile Updated'
        })
    } catch (error) {
         console.log(error)
        res.json({
            success:false,
            message:error.message
        }) 
    }
}
export  {changeAvailability,doctorList,doctorLogin,getDocAppointments,appointmentComplete,appointmentCancel,doctorDashboard,doctorProfile,updateProfile}