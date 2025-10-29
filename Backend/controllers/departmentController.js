import { response } from "express";
import Department from '../models/Deparment.js'

const addDepartment = async (req, res)=>{
    try {
        const {depart_name, description} = req.body;

        const depart = await Department.findOne({depart_name});
        if(depart){
            return res.status(402).json({success:false, error:"Department exist"})
        }
        const newDepart = new Department({
            depart_name,
            description
        });
        await newDepart.save();
        return res.status(200).json({success:true, department: newDepart, message:"Department created"})


    } catch (error) {
        return res.status(500).json({success:false, error:"Error at department controller"})
    }
}

const gtDepartments = async (req, res)=>{
    try {
        const departments = await Department.find();
        return res.status(200).json({success:true, departments, message:"Departments fatched"})
    } catch (error) {
        return res.status(500).json({success:false, error:"Error at department controller getDepartments"})
    }
}

const getOneDeparment = async(req, res)=>{
    try {
        const {id} = req.params;
        const depDetails = await Department.findById({_id:id});
        return res.status(200).json({success:true, depDetails, message:"Details fatched"})

    } catch (error) {
        return res.status(500).json({success:false, error:"Error at department controller at getOneDepartment"})
    }
}

const updateDepartment = async(req,res)=>{
    try {
        const {id} = req.params;
        const {depart_name, description}= req.body;
        const updatedDepart = await Department.findByIdAndUpdate({_id:id}, {
            depart_name,
            description
        });
        return res.status(200).json({success:true, depDetails:updatedDepart, message:"Department updated"})
    } catch (error) {
        return res.status(500).json({success:false, error:"Error at department controller at updateDepartment"});
    }
}

const deleteDepartment = async(req,res)=>{
    try {
        const {id} = req.params;
        const deletedDepartment = await Department.findByIdAndDelete({_id:id});
        return res.status(200).json({success:true, deleteDepartment, message:"Department deleted"})
    } catch (error) {
        return res.status(500).json({success:false, error:"Error at department controller at updateDepartment"});
    }
}

const depList = async(req,res)=>{
    try {
        const departmentList = await Department.find({}, "depart_name _id");
        return res.status(200).json({success:true, departmentList, message:"Department list fatched"})
    } catch (error) {
        
    }
}

export {addDepartment, gtDepartments, getOneDeparment, updateDepartment, deleteDepartment, depList};