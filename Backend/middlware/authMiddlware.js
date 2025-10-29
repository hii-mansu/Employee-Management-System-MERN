import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const verifyUser = async (req , res , next)=>{
    try {
        const token = req.headers.authorization.split(" ")[1];
        console.log("hello")
        if(!token){
            return res.status(404).json({success:false, error:'Token not found'});
        }
        console.log("Token found", token)
        const decodeToken  = jwt.verify(token, process.env.JWT_TOKEN);
        if(!decodeToken){
            return res.status(404).json({success:false, error: 'Invalid token'})
        }

        const user = await User.findById({_id: decodeToken._id}).select('-password');
        req.user = user;
        next();
    } catch (error) {
        return res.status(500).json({success:false, error: 'Error at authM. Vs.'})
    }
}

export default verifyUser;