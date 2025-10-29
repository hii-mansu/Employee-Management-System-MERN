import mongoos, { mongo } from 'mongoose'

const departmentSchema = new mongoos.Schema({
    depart_name:{type:String, required:true},
    description:{type:String},
    createdAt:{type:Date, default: Date.now},
    updatedAt:{type:Date, default: Date.now}
})

const Department = mongoos.model("Department", departmentSchema);
export default Department;