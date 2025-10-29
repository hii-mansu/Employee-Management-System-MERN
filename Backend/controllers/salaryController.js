import User from '../models/User.js';
import Employee from '../models/EmployeeSchema.js';
import Salary from '../models/Salary.js';
import mongoose from "mongoose";

const addSalary = async(req,res)=>{

    try {
        const {userId, salary, bonus, deduction,total, date, department} = req.body;

        const employee = await Employee.findOne({userId});
        if(!employee){
            return res.status(400).json({success:false, error:"Employee not found with this userId"});
        }

        const createSalary = new Salary({
            mainUserId: new mongoose.Types.ObjectId(userId),
             salary, bonus, deduction, total, date, 
             department: new mongoose.Types.ObjectId(department)
        });

        const doneSalary = await createSalary.save();
        if(!doneSalary){
            return res.status(400).json({success:false, error:"Salary not added"});
        }

        return res.status(200).json({success:true, doneSalary, message:"Salary added"});
    } catch (error) {
        if(error){
            console.log(error);
            return res.status(400).json({success:false, error:"Error at AC in As"});
        }
    }

}

const fatchSalaries = async(req,res)=>{
    try {
        const salaryList = await Salary.find().populate("mainUserId", "name").populate("department", "depart_name");
        if(!salaryList){
            return res.status(400).json({success:false, error:"No salaries exist"});
        }


        return res.status(200).json({success:true, salaryList, message:"Salaries found"});
    } catch (error) {
        return res.status(400).json({success:false, message:"Error at Sc in Fs"});
    }
}

const getSalaryForOneEmployee = async(req,res)=>{
    try {
        const {id} = req.params;
        const salaries = await Salary.find({mainUserId:id}).populate("mainUserId", "name");
        if(!salaries){
            return res.status(400).json({success:false, error:"No salaries exist for this employee"});
        }
        return res.status(200).json({success:true, salaries, message:"Salaries found"});
    } catch (error) {
        if(error){
            return res.status(400).json({success:false, error:"Error at SC GSOE"});
        }
    }
}

export {addSalary, fatchSalaries, getSalaryForOneEmployee};