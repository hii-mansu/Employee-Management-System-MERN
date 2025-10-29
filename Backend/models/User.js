import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name:{type: String, required: true},
    email:{type: String, required: true},
    password:{type:String, required:true},
    profilePicture:{type:String},
    role:{type:String, enum:["employee", "admin"], required:true},
    createdAt:{type:Date,default:Date.now},
    updatedAt:{type:Date, default:Date.now},
})

const User = mongoose.model("User", userSchema);
export default User;