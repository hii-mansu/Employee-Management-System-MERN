import User from '../models/User.js';
import bcrypt from 'bcrypt';
import JWT from 'jsonwebtoken';


 const login = async (req,res)=>{
    try {
        const {email, password} = req.body;
        const user =  await User.findOne({email});
        if(!user){
            res.status(401).json({success:false, error:"User not found"});
        }
        const matchPassword = await bcrypt.compare(password, user.password);
        if(!matchPassword){
            res.status(401).json({success:false, error:"Rong username or password."});
        }

        const token = JWT.sign({_id: user._id, role: user.role}, process.env.JWT_TOKEN, {expiresIn: "10d"});
        res.status(200).json({success:true, message:"Loggedin successfully", token, user:{_id: user._id, name: user.name, role: user.role}});
    } catch (error) {
        console.log(error.message);
        res.status(500).json({success:false, error:error.message});
    }
}

const verify = (req, res)=>{
    return res.status(200).json({success:true, user:req.user});
}

export {login, verify};