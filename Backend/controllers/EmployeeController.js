import User from '../models/User.js';
import Employee from '../models/EmployeeSchema.js';
import bcrypt from 'bcrypt';
import mongoose from "mongoose";


const addEmployee = async(req, res)=>{
    try {
        const {
        name,
        email,
        employeeId,
        dob,
        gender,
        maritalStatus,
        designation,
        depart_name,
        salary,
        password,
        role
    } = req.body;
    const user = await User.findOne({email});
    if(user){
        return res.status(500).json({success:false, error:"Employee Exist"});
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        name,
        email,
        password:hashPassword,
        role
    })

    const savedUser = await newUser.save();

    const newEmployee = new Employee({
        userId: new mongoose.Types.ObjectId(savedUser._id),
        employeeId,
        dob,
        gender,
        maritalStatus,
        designation,
        department: new mongoose.Types.ObjectId(depart_name),
        salary
    });

    await newEmployee.save();
    return res.status(200).json({success:true, message:"Employee added"})

    } catch (error) {
        console.error("Employee create error:", error);
        return res.status(400).json({success:false, error:"Error at addEmployee EmployeeController"});
    }
}

const fatchEmployee = async (req,res)=>{
    try {
        const fatchedEmployees = await Employee.find().populate("userId", "name email role" ).populate("department", "depart_name");
        return res.status(200).json({success:true, fatchedEmployees, message:"Employees list fatched successfully."})
    } catch (error) {
        return res.status(404).json({success:false, error:"Error at employee controller in fatchEmployee"});
    }
}

const deleteEmployee = async (req, res)=>{
    try {
        const {id} = req.params;

        const EmployeeDel = await Employee.findOne({userId: id});
        if(!EmployeeDel){
            return res.status(400).json({success:false, error:"Employee not exist"});
        }
        await User.findByIdAndDelete(id);
        await Employee.findOneAndDelete({userId: id});
        return res.status(200).json({success:true, message:"Employee deleted"});
    } catch (error) {
        console.log(error)
        return res.status(400).json({success:false, error:"Error at EmpC in DeleteEmp."})
    }
}

const FatchOne = async(req,res)=>{
    try {
        const {id} = req.params;

        const employee = await Employee.findOne({userId: id})
        if(!employee){
            return res.status(400).json({success:false, error:"Employee not found"});
        }
        const employeeDetails = await Employee.findOne({userId: id}).populate("userId", "name email role").populate("department", "depart_name");
        return res.status(200).json({success:true, employeeDetails, message:"Employee found"});
    } catch (error) {
        console.log(error);
        return res.status(400).json({success:false, error:"Error at EC in FOne"});
    }
}

const updateEmployee = async(req,res)=>{
    
    try {
        const {id} = req.params;
        const {name,
            email,
            employeeId,
            dob,
            gender,
            maritalStatus,
            designation,
            depart_name,
            salary,
            role} = req.body;

        const userUpdate = await User.findByIdAndUpdate({_id:id},{
            name, role, email
        },  { new: true });
        const userUpdated = await userUpdate.save();
        if(!userUpdated){
            return res.status(400).json({success:false, error:"User not updated"});
        }; 
        const employeeUpdate = await Employee.findOneAndUpdate({userId:id}, {
            employeeId,
            dob,
            gender,
            salary,
            maritalStatus,
            designation,
            department: depart_name,
        },  { new: true });
        const employeeUpdated = await employeeUpdate.save();
        if(!employeeUpdated){
            return res.status(400).json({success:false, error:"Employee not updated"});
        };

        const updatedUandE = await Employee.findOne({userId:id}).populate("userId", "name email role");
        return res.status(200).json({success:true, updatedUandE, message:"User updated"});
    } catch (error) {
        console.log(error);
        return res.status(400).json({success:false, error:"Error at EC in UE."});
    }
}

const empListByDepId = async(req,res)=>{
    try {
        const {id} = req.params;
        const employees = await Employee.find({department:id});
        if(!employees){
            return res.status(400).json({success:false, error:"Employees not found for this department"});
        }
        const userIds = employees.map(emp=> emp.userId);
        const employeesList = await Employee.find({userId : { $in: userIds}}).populate("userId", "name email") 

        if(!employeesList){
            return res.status(400).json({success:false, error:"EmployeesList not found for this userIds"});
        }

        return res.status(200).json({success:true, employeesList, message:"EmployeesList found"});
    } catch (error) {
        console.log(error);
        return res.status(400).json({success:false, error:"error at EC EMPLBDI"});
    }
}

const fatchEmpDetailsByEmpId = async(req,res)=>{
    try {
        const {id} = req.params;

    const empdtl = await Employee.findById({_id:id})
    if(!empdtl){
        return res.status(400).json({success:false, error:"Employee not found with this employee id."})
    }
    return res.status(200).json({success:true,empdtl, message:"Employee found with this employee id."})
    
    } catch (error) {
        if(error){
            console.log(error);
            return res.status(400).json({success:false, error:"Error at EC fatchEmpDetailsByEmpId"})
        }
    }
}

const fatchEmpDtlForEmpprofile = async(req,res)=>{
    try {
        const {id} = req.params;
        const details = await Employee.findOne({userId:id}).populate("userId", "name email role").populate("department", "depart_name")
        if(!details){
            return res.status(400).json({success:false, error:"Not user found"})
        }

        return res.status(200).json({success:true, details, message:"User found"})
    } catch (error) {
        if(error){
            return res.status(400).json({success:false, error:"Error at EC in FEDEF"})
        }
    }
}

const setEmployeePassword = async(req, res)=>{
    try {
        const {id} = req.params;
        const {newpass, current} = req.body;
        const findUser = await User.findById(id);
        if(!findUser){
            return res.status(400).json({success:false, error:"No user found."})
        }
        const confirmMatch = await bcrypt.compare(current, findUser.password);
        if(!confirmMatch){
            return res.status(400).json({success:false, error:"Current password is invalid"});
        }
        const hashPass = await bcrypt.hash(newpass, 10);

        const updatePass = await User.findByIdAndUpdate(id, {password: hashPass}, {new:true});
        if(!updatePass){
            return res.status(400).json({success:false, error:"Password not changed."});
        }

        return res.status(200).json({success:true, error:"Updated"});

    } catch (error) {
        if(error){
            return res.status(400).json({success:false, error:"Error on EC in SEP."});
        }
    }
}

export{addEmployee, fatchEmployee, deleteEmployee, FatchOne, updateEmployee, empListByDepId, fatchEmpDetailsByEmpId, fatchEmpDtlForEmpprofile, setEmployeePassword};