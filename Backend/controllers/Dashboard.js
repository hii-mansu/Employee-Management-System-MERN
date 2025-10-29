import Deparment from '../models/Deparment.js'
import Employee from '../models/EmployeeSchema.js'
import Salary from '../models/Salary.js'
import Leave from '../models/Leave.js'

const dashBoardAdmin = async(req,res)=>{
    try {
        const departmentCount = await Deparment.find({}, { depart_name: 1, _id: 0 });
        if(!departmentCount){
            return res.status(400).json({success:false, error:"No department found"});
        }

        const employeeCount = await Employee.find({}, { employeeId: 1, userId: 1, _id: 0 }).populate("userId", "name");
        if(!employeeCount){
            return res.status(400).json({success:false, error:"No employee found"});
        }

        const salaryCount = await Salary.find({}, { total: 1,mainUserId:1, _id: 0 }).populate("mainUserId", "name");
        if(!salaryCount){
            return res.status(400).json({success:false, error:"No salary found"});
        }

        const leaveCount = await Leave.find({}, { status: 1,name: 1, _id: 0 });
        if(!leaveCount){
            return res.status(400).json({success:false, error:"No leave found"});
        }

        return res.status(200).json({success:true,departmentCount, salaryCount, leaveCount, employeeCount, message:"All details found."});
    } catch (error) {
        if(error){
            console.log("Dashboard error", error)
            return res.status(400).json({success:false, error:"Error at D in DA"});
        }
    }
}

export {dashBoardAdmin};