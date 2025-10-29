import mongoose, { Schema } from "mongoose";


const salarySchema = new mongoose.Schema({
    mainUserId:{type:Schema.Types.ObjectId, ref: "User", required: true},
    date:{type:Date},
    salary:{type:String, required:true},
    bonus:{type:String},
    deduction:{type:String},
    total:{type:String, required:true},
    department:{type:Schema.Types.ObjectId, ref:"Department", required:true},
    createdAt:{type:Date,default:Date.now},
    updatedAt:{type:Date, default:Date.now},
})

const Salary = mongoose.model("Salary", salarySchema);
export default Salary