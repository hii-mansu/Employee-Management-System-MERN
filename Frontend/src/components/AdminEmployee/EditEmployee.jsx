import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import {User,Mail,
  BadgeCheck,
  Calendar,
  UserCircle,
  Heart,
  IdCard,
  Venus,
  CheckCircle,
  Briefcase,
  Building2,
  ArrowLeft,
  Wallet,
  Shield,} from 'lucide-react';

const EditEmployee = () => {

     const [departmentList, setDepartmentList] = useState([
        {
          depart_name: "",
          id: "",
        },
      ]);
      const navigate = useNavigate();
      const {id} = useParams();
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

      useEffect(()=>{
         const fatchEmployeeDetails = async ()=>{
            try {
                const response = await axios.get(`http://localhost:5000/api/employee/get/${id}`, 
                    {headers:{
                        "Authorization": `Bearer ${localStorage.getItem("token")}`
                    }}
                )
                if(response.data.success){
                    console.log(response.data);
                    setEmployee({
                        ...response.data.employeeDetails,
  name: response.data.employeeDetails.userId.name,  
  email: response.data.employeeDetails.userId.email,
  role: response.data.employeeDetails.userId.role,
  maritalStatus: response.data.employeeDetails.maritalStatus,
                    })
                }
            } catch (error) {
                if(error.response){
                    console.log(error.response.data);
                }
            }
        }
        fatchEmployeeDetails();
      },[])



    const handleChange = (e)=>{
        const {name, value} = e.target;
        setEmployee({...employee, [name]: value});
    }

    const submitHandler = async(e)=>{
        e.preventDefault();
        try {
          const response = await axios.put(`http://localhost:5000/api/employee/edit/${id}`, employee, {
          headers:{
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          }
        })
        if(response.data.success){
          console.log(response.data);
          navigate('/admin-dashboard/employees')
        }
        } catch (error) {
          if(error){
            console.log(error.response)
          }
        }
    }

  return (
    <div className="flex flex-col h-auto max-w-4xl mx-auto mt-12 gap-6 p-6 rounded-2xl border border-blue-100 shadow-lg shadow-blue-100 bg-white">
      <h2 className="text-2xl font-bold text-blue-500 text-center">Update Employee</h2>
      <form onSubmit={submitHandler} className="grid grid-cols-2 gap-6">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-semibold flex items-center gap-2">
            <User className="w-4 h-4 text-gray-500" /> Name
          </label>
          <input
            className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400"
            type="text"
            name="name"
            placeholder="Employee name"
            value={employee.name}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-semibold flex items-center gap-2">
            <Mail className="w-4 h-4 text-gray-500" /> Email
          </label>
          <input
            className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400"
            type="email"
            name="email"
            placeholder="Email"
            value={employee.email}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="employeeId" className="text-sm font-semibold flex items-center gap-2">
            <IdCard className="w-4 h-4 text-gray-500" /> Employee Id
          </label>
          <input
            className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400"
            type="text"
            name="employeeId"
            placeholder="Employee id"
            value={employee.employeeId}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="dob" className="text-sm font-semibold flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-500" /> Date of Birth
          </label>
          <input
            className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400"
            type="date"
            name="dob"
            value={employee.dob}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="gender" className="text-sm font-semibold flex items-center gap-2">
            <Venus className="w-4 h-4 text-gray-500" /> Gender
          </label>
          <select
            name="gender"
            className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400"
            onChange={handleChange}
            value={employee.gender}
          >
            <option>Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="maritalStatus" className="text-sm font-semibold flex items-center gap-2">
            <Heart className="w-4 h-4 text-gray-500" /> Marital Status
          </label>
          <select
            name="maritalStatus"
            className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400"
            onChange={handleChange}
            value={employee.maritalStatus}
          >
            <option>Select</option>
            <option value="married">Married</option>
            <option value="unmarried">Unmarried</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="designation" className="text-sm font-semibold flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-gray-500" /> Designation
          </label>
          <input
            className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400"
            type="text"
            name="designation"
            placeholder="Employee designation"
            value={employee.designation}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="salary" className="text-sm font-semibold flex items-center gap-2">
            <Wallet className="w-4 h-4 text-gray-500" /> Salary
          </label>
          <input
            className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400"
            type="number"
            name="salary"
            placeholder="Employee salary"
            value={employee.salary}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="depart_name" className="text-sm font-semibold flex items-center gap-2">
            <Building2 className="w-4 h-4 text-gray-500" /> Department
          </label>
          <select
            name="depart_name"
            className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400"
            onChange={handleChange}
            value={employee.depart_name}
          >
            <option>Select</option>
            {departmentList.map((dep) => (
              <option key={dep.id} value={dep.id}>
                {dep.depart_name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="role" className="text-sm font-semibold flex items-center gap-2">
            <Shield className="w-4 h-4 text-gray-500" /> Role
          </label>
          <select
            name="role"
            className="outline-0 rounded-lg px-3 py-2 border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-400"
            onChange={handleChange}
            value={employee.role}
          >
            <option>Select</option>
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="col-span-2 flex justify-between">
          <button onClick={()=> navigate('/admin-dashboard/employees')}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow hover:opacity-95 flex flex-row gap-4 items-center"><ArrowLeft className="w-4 h-4 text-white" />Back
          </button>
          <button
            type="submit"
            className="rounded-lg flex flex-row items-center gap-2 px-6 py-2 bg-blue-600 text-white font-semibold hover:bg-blue-500 transition"
          ><CheckCircle className="w-4 h-4 text-white" />
            Update Employee
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditEmployee