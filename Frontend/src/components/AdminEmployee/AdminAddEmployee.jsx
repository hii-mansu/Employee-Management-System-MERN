import React, { useEffect, useState } from "react";
import axios from "axios";
import {useNavigate} from 'react-router-dom';
import { User, Mail, IdCard, Calendar, Venus, Heart, Briefcase, Building2, Wallet, Shield, Key, Save, ArrowLeft } from "lucide-react";

const AdminAddEmployee = () => {
  const navigate = useNavigate();
  const [departmentList, setDepartmentList] = useState([
    {
      depart_name: "",
      id: "",
    },
  ]);
  const [employee, setEmployee] = useState({
        name:"",
        email: "",
        employeeId: "",
        dob: "",
        gender: "",
        maritalStatus: "",
        designation: "",
        depart_name: "",
        salary: "",
        password: "",
        role: ""
  })



  useEffect(() => {
    const depFatch = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/department/fatchDeplist",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
          console.log(response.data);
          const depListData = response.data.departmentList.map((dep) => ({
            depart_name: dep.depart_name,
            id: dep._id,
          }));

          setDepartmentList(depListData);
        }
      } catch (error) {
        if (error.response) {
          console.log(error.response.data);
        }
      }
    };
    depFatch();
  }, []);

const handleChange = (e)=>{
    const {name, value} = e.target;
    setEmployee({...employee, [name]: value});
}

  const submithandler = async(e)=>{
    e.preventDefault();
    console.log(employee)
    try {

        const response = await axios.post('http://localhost:5000/api/employee/add', employee,{
          headers:{
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        })
        if(response.data.success){
          console.log(response.data)
          navigate('/admin-dashboard/employees');
        }
    } catch (error) {
      console.log(error)
        if(error.response){
          console.log(error.response)
          alert(error.response.data.error);
        }
    }
  }


    return (
    <div className="my-2 flex flex-col h-auto max-w-4xl mx-auto mt-12 gap-6 p-6 rounded-2xl border border-blue-100 shadow-lg shadow-blue-100 bg-white">
      <h2 className="text-2xl font-bold text-blue-500 text-center">Add Employee</h2>
      <form onSubmit={submithandler} className="grid grid-cols-2 gap-6">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><User className="w-4 h-4 text-blue-500" /> Name</label>
          <input type="text" name="name" placeholder="Employee name" onChange={handleChange} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><Mail className="w-4 h-4 text-blue-500" /> Email</label>
          <input type="email" name="email" placeholder="Email" onChange={handleChange} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><IdCard className="w-4 h-4 text-blue-500" /> Employee Id</label>
          <input type="text" name="employeeId" placeholder="Employee id" onChange={handleChange} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><Calendar className="w-4 h-4 text-blue-500" /> Date of Birth</label>
          <input type="date" name="dob" onChange={handleChange} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><Venus className="w-4 h-4 text-blue-500" /> Gender</label>
          <select name="gender" onChange={handleChange} value={employee.gender} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400">
            <option>Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><Heart className="w-4 h-4 text-blue-500" /> Marital Status</label>
          <select name="maritalStatus" onChange={handleChange} value={employee.maritalStatus} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400">
            <option>Select</option>
            <option value="married">Married</option>
            <option value="unmarried">Unmarried</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><Briefcase className="w-4 h-4 text-blue-500" /> Designation</label>
          <input type="text" name="designation" placeholder="Employee designation" onChange={handleChange} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><Wallet className="w-4 h-4 text-blue-500" /> Salary</label>
          <input type="number" name="salary" placeholder="Employee salary" onChange={handleChange} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><Building2 className="w-4 h-4 text-blue-500" /> Department</label>
          <select name="depart_name" onChange={handleChange} value={employee.depart_name} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400">
            <option>Select</option>
            {departmentList.map((dep) => (
              <option key={dep.id} value={dep.id}>{dep.depart_name}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><Shield className="w-4 h-4 text-blue-500" /> Role</label>
          <select name="role" onChange={handleChange} value={employee.role} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400">
            <option>Select</option>
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold flex items-center gap-2"><Key className="w-4 h-4 text-blue-500" /> Password</label>
          <input type="password" name="password" placeholder="Password" onChange={handleChange} className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="col-span-2 flex justify-between">
          <button onClick={()=> navigate('/admin-dashboard/employees')}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow hover:opacity-95 flex flex-row gap-4 items-center"><ArrowLeft className="w-4 h-4 text-white" />Back
                    </button>
          <button type="submit" className="flex items-center gap-2 rounded-lg px-6 py-2 bg-blue-600 text-white font-semibold hover:bg-blue-500 transition">
            <Save className="w-4 h-4" /> Add Employee
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminAddEmployee;
