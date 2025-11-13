import express from 'express'
import { doctorList,doctorLogin,getDocAppointments,appointmentComplete,appointmentCancel,doctorDashboard,updateProfile,doctorProfile } from '../controllers/doctorController.js'
import authDoctor from '../middlewares/authDoctor.js'
const doctorRouter=express.Router()
doctorRouter.get('/list',doctorList)
doctorRouter.post('/login',doctorLogin)
doctorRouter.post('/appointments',authDoctor,getDocAppointments)
doctorRouter.post('/cancel-appointment',authDoctor,appointmentCancel)
doctorRouter.post('/complete-appointment',authDoctor,appointmentComplete)
doctorRouter.post('/dashboard',authDoctor,doctorDashboard)
doctorRouter.post('/update-profile',authDoctor,updateProfile)
doctorRouter.post('/profile',authDoctor,doctorProfile)
export default doctorRouter