import mongoose, { Schema } from "mongoose";


const leaveSchema = new mongoose.Schema({
    userId:{type:Schema.Types.ObjectId, ref: "Employee", required: true},
    dateFrom:{type:String, required:true},
    dateTo:{type:String},
    leaveType:{type:String, required:true},
    description:{type:String, required:true},
    name:{type:String, required:true},
    status: { type: String, enum: ["Pending", "Approved", "Declined"], default: "Pending" },
    createdAt:{type:Date,default:Date.now},
    updatedAt:{type:Date, default:Date.now},
})

const Leave = mongoose.model("Leave", leaveSchema);
export default Leave