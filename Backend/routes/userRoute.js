import express from 'express'
import upload from '../middlewares/multer.js'
import { bookAppointment, getProfile, registerUser, updateProfile, userLogin,listAppointment,cancelAppointment,paymentRazorpay,verifyRazorpay } from '../controllers/userController.js'
import authUser from '../middlewares/authUser.js'
const userRouter=express.Router()
userRouter.post('/register',registerUser)
userRouter.post('/login',userLogin)
userRouter.post('/get-profile',authUser, getProfile)
userRouter.post('/update-profile',upload.single('image'), authUser, updateProfile)
userRouter.post('/book-appointment',authUser, bookAppointment)
userRouter.post('/get-appointment',authUser, listAppointment)
userRouter.post('/cancel-appointment',authUser, cancelAppointment)
userRouter.post('/payment-razorpay',authUser, paymentRazorpay)
userRouter.post('/verifyRazorpay',authUser, verifyRazorpay)
export default userRouter