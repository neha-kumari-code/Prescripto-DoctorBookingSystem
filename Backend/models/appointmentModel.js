import mongoose from 'mongoose'

const appointmentSchema=new mongoose.Schema({
    userId:{type:String, required:true},
    docId:{type:String, required:true},
    userData:{type:Object, required:true},
    docData:{type:Object, required:true},
    slotDate:{type:String, required:true},
    slotTime:{type:String, required:true},
    date:{type:Number, required:true},
    amount:{type:Number, required:true},
    payment:{type:Boolean, default:false},
    isCompleted:{type:Boolean, default:false},
    cancelled:{type:Boolean, default:false}
})
const appointmentModel=mongoose.model.appointment || mongoose.model('appointment',appointmentSchema)
export default appointmentModel