import { Mongoose } from "mongoose";
import Leave from "../models/Leave.js";
import User from "../models/User.js";
import mongoose from "mongoose";

const addLeave = async(req, res) => {
  try {
    const { leaveType, dateFrom, dateTo, description, userId, name } = req.body;
    const user = await User.findById({_id:userId})
    if(!user){
        return res.status(400).json({success:false, error:"User not found."})
    }

    const addLeave = new Leave({
    leaveType,
    dateFrom,
    dateTo,
    description,
    userId: new mongoose.Types.ObjectId(userId),
    name,
    })

    const AddedLeave = await addLeave.save();
    if(!AddedLeave){
        return res.status(400).json({success:false, error:"Leave not added."})
    }

    return res.status(200).json({success:true, AddedLeave, message:"Leave added."})
  } catch (error) {
    if(error){
        return res.status(400).json({success:false, error:"Error at Lc Ac"})
    }
  }
};

const fatchOwnLeave = async(req,res)=>{
    try {
        const {id} = req.params;
        const leaves = await Leave.find({userId:id});
        if(!leaves){
            return res.status(400).json({success:false, error:"No leaves found."})
        }
        return res.status(200).json({success:true, leaves, message:"Leaves found."})
    } catch (error) {
        if(error){
            return res.status(400).json({success:false, error:"Error at LC in FOL"})
        }
    }
}

const fatchAllLeaves = async(req,res)=>{
    try {
        const leaves = await Leave.find()
        if(!leaves){
            return res.status(400).json({success:false, error:"No leaves found."})
        }
        return res.status(200).json({success:true, leaves, message:"Leaves found."})
    } catch (error) {
        if(error){
            return res.status(400).json({success:false, error:"Error at LC in FAL"})
        }
    }
}

const updateStatus = async(req,res)=>{
    try {
        const {statusCode} = req.body;
        const {id} = req.params;

            let status = "";

    if (statusCode === "Approve") {
      status = "Approved";
    } else if (statusCode === "Decline") {
      status = "Declined";
    }
    const update = await Leave.findByIdAndUpdate(id,{ status },
      { new: true })

      if(!update){
        return res.status(400).json({success:false, error:"Status not updated."})
      }
      return res.status(200).json({success:true, message:"Status updated."})
    } catch (error) {
        if(error){
            return res.status(400).json({success:false, error:"Error at LC in US"})
        }
    }
}

export { addLeave, fatchOwnLeave, fatchAllLeaves, updateStatus };
