import validator from 'validator'
import userModel from '../models/userModel.js'
import bcrypt from 'bcrypt'
import {v2 as cloudinary} from 'cloudinary'
import  jwt from 'jsonwebtoken'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'
import razorpay from 'razorpay'
const registerUser=async(req,res)=>{
    try {
       const {name,email,password}=req.body
    if(!name || !email || !password){
        res.json({
            success:false,
            message:'missing details'
        })
    }
    if(!validator.isEmail(email)){
        res.json({
            success:false,
            message:'enter a valid email'
        })
    }
    if(password.length<8){
        res.json({
            success:false,
            message:'enter a strong password'
        })
    }
    const salt=await bcrypt.genSalt(8)
    const hashedPassword=await bcrypt.hash(password,salt)
    // now add to Database
    const userData={
        name,
        email,
        password:hashedPassword,
    }
    const newUser=new userModel(userData)
    const user=await newUser.save()
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET)
    return res.json({
        success:true,
       token
    }) 
    } catch (error) {
        console.log(error)
        return res.json({
            success:false,
            message:error.message
        })
    }
    
}

const userLogin=async(req,res)=>{
    try {
    const {email,password}=req.body
    if(!email,!password){
        return res.json({
            success:false,
            message:'missing details! login again'
        })
    }
    const user=await userModel.findOne({email})
    if(user){
        // if user exist
        //match user password
        const isMatch=await bcrypt.compare(password,user.password)
        if(isMatch){
            // now user can login into web app
            const token=jwt.sign({id:user._id},process.env.JWT_SECRET)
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
    }else{
        return res.json({
            success:false,
            message:'user does not exist'
        })
    }
    } catch (error) {
        return res.json({
            success:false,
            message:error.message
        })
    }
}

//api for my-profile
const getProfile=async(req,res)=>{
    try {
        const {userId}=req.body
        const userData=await userModel.findById(userId).select('-password')
        res.json({
            success:true,
            userData
        })
    } catch (error) {
        return res.json({
            success:false,
            message:error.message
        })
    }
}

// api for update pofile
const updateProfile=async(req,res)=>{
    try {
        const {userId,name,password,phone,address,dob,gender}=req.body
    const imageFile=req.file
    if(!name || !phone || !gender || !dob){
        return res.json({
            success:false,
            message:"data missing"
        })
    }
    await userModel.findByIdAndUpdate(userId,{name,password,phone,gender,dob,address:JSON.parse(address)})
    if(imageFile){
        //upload img ot cloudinary
        const imageUpload=await cloudinary.uploader.upload(imageFile.path,{resource_type:'image'})
        const imageUrl=imageUpload.secure_url
        await userModel.findByIdAndUpdate(userId,{image:imageUrl})

    }
    res.json({
        success:true,
        message:'profile updated'
    })
    } catch (error) {
        return res.json({
            success:false,
            message:error.message
        })
    }
    
}

// api for appointment book
const bookAppointment=async(req,res)=>{
    try {
         const {userId,docId,slotDate,slotTime}=req.body
         // doctor Data, doctor model se le lo
         const docData=await doctorModel.findById(docId).select('-password')
         if(!docData.available){
            //doctor not available to take appointment
            return res.json({
                success:false,
                message:'doctor not available'
            })
         }
         const slots_booked=docData.slots_booked
         if(slots_booked[slotDate]){
            if(slots_booked[slotDate].includes(slotTime)){
                 return res.json({
                success:false,
                message:'slot not available'
            })
            }else{
                slots_booked[slotDate].push(slotTime)
            }
         }else{
            slots_booked[slotDate]=[]
            slots_booked[slotDate].push(slotTime)
         }
         // same user Data v userModel se le lete h
         const userData=await userModel.findById(userId).select('-password')
         delete docData.slots_booked
         const appointmentData={
            userId,
            docId,
            userData,
            docData,
            slotDate,
            slotTime,
            date:Date.now(),
            amount:docData.fees,
         }
         const newAppointment=new appointmentModel(appointmentData)
         await newAppointment.save()

         // save new slot time to doc Data
         await doctorModel.findByIdAndUpdate(docId,{slots_booked})
         return res.json({
            success:true,
            message:'Appointment Booked'
         })
    } catch (error) {
        return res.json({
            success:false,
            message:error.message
        })
    }
}
const listAppointment=async(req,res)=>{
    try {
        const {userId}=req.body
        const appointments=await appointmentModel.find({userId})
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
const cancelAppointment=async(req,res)=>{
    try {
        const {userId,appointmentId}=req.body
       const appointment=await appointmentModel.findById(appointmentId)
       if(appointment.userId!==userId){
        return res.json({
            success:false,
            message:'Unauthorized action'
        })
       }
       // agr userId match kr rha h then cancelled property ko update kro sime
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
// api to make payment for appointment booking using razorpay

const razorpayInstance=new razorpay({
    key_id:process.env.RAZORPAY_KEY_ID,
    key_secret:process.env.RAZORPAY_KEY_SECRET
})
const paymentRazorpay=async(req,res)=>{
    try {
         const {appointmentId}=req.body
    const appointmentData=await appointmentModel.findById(appointmentId)
    if(!appointmentData || appointmentData.cancelled){
        // ya to appointment nhi h ya wo appointment cancel ho chuka h
        return res.json({
            success:false,
            message:'appointment cancelled or not found'
        })
    }
    // creating optiona for razorpay payment
    const options={
        amount:appointmentData.amount *100,// Razorpay accepts amount in paise
        currency:process.env.CURRENCY,
        receipt:appointmentId
    }
    const order= razorpayInstance.orders.create(options)
    return res.json({
        success:true,
        order
    })
    } catch (error) {
        return res.json({
            success:false,
            message:error.message
        })
    }
   
}
const verifyRazorpay=async(res,req)=>{
    try {
        const {razorpay_order_id}=req.body
        const orderInfo=await razorpayInstance.orders.fetch(razorpay_order_id)
        if(orderInfo.status==='paid'){
            // paid h to appointmentmodel ke payment ko true krenge
            // orderInfo ke receipt me appointment Id hoga q ki receipt me hm appointmentId rakhe the
            await appointmentModel.findByIdAndUpdate(orderInfo.receipt,{payment:true})
            return res.json({
                success:true,
                message:'payment successful'
            })
        }else{
            return res.json({
                success:false,
                message:'payment failed'
            }) 
        }
    } catch (error) {
         return res.json({
            success:false,
            message:error.message
        })
    }
}
export {registerUser,userLogin,getProfile,updateProfile,listAppointment,bookAppointment,cancelAppointment,paymentRazorpay,verifyRazorpay}