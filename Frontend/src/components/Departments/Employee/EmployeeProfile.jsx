import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import {User,Mail,
  BadgeCheck,
  Calendar,
  UserCircle,
  Heart,
  Briefcase,
  Building2,
  ArrowLeft,
  Wallet,
  Shield,} from 'lucide-react';

  
const EmployeeProfile = () => {

    const {user} = useAuth();
  const id = user._id;


    const navigate = useNavigate();
    const [employee, setEmployee] = useState({
            name:" ",
            email:" ",
            employeeId:" ",
            dob:" ",
            gender:" ",
            maritalStatus:" ",
            designation:" ",
            depart_name:" ",
            salary:" ",
            role:" "
    });

    useEffect(()=>{
        const getDetails = async()=>{
            try {
                const response = await axios.get(`http://localhost:5000/api/employee/fatchEmpDtlForEmpprofile/${id}`, {
                    headers:{
                        "Authorization": `Bearer ${localStorage.getItem("token")}`
                    }
                })
                if(response.data.success){
                    console.log(response.data)
                    setEmployee({...response.data.details,

                        name:response.data.details.userId.name,
                        email:response.data.details.userId.email,
                        role:response.data.details.userId.role,
                        depart_name:response.data.details.department.depart_name,
                    })
                }
            } catch (error) {
                if(error){
                    console.log(error.response)
                }
            }
        }
        getDetails();
    },[])




  


  return (
<div className="max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow-md mt-[50px]">
<div className="flex items-center gap-4">
<div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-semibold text-gray-700">
<User className="w-10 h-10 text-gray-500" />
</div>
<div className="flex-1">
<h2 className="text-2xl font-semibold text-gray-900">{employee.name}</h2>
<p className="text-sm text-gray-500">{employee.designation} • {employee.role}</p>
<p className="mt-2 gap-1 text-sm text-gray-600 flex flex-row items-center"><Mail className="w-4 h-4 text-gray-500" />{employee.email}</p>
</div>
<div className="text-right">
<div className="text-sm text-gray-500 flex flex-row gap-1 items-center"><BadgeCheck className="w-4 h-4 text-gray-500" />Employee ID</div>
<div className="font-medium text-gray-900">{employee.employeeId}</div>
</div>
</div>


<div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
<div className="p-4 rounded-lg border border-gray-100 bg-gray-50">
<div className="text-xs text-gray-500">Date of Birth</div>
<div className="mt-1 font-medium flex flex-row gap-1 items-center"><Calendar className="w-4 h-4 text-gray-500" />{employee.dob}</div>
</div>


<div className="p-4 rounded-lg border border-gray-100 bg-gray-50">
<div className="text-xs text-gray-500">Gender</div>
<div className="mt-1 font-medium flex flex-row gap-1 items-center"><UserCircle className="w-4 h-4 text-gray-500" />{employee.gender}</div>
</div>


<div className="p-4 rounded-lg border border-gray-100 bg-gray-50">
<div className="text-xs text-gray-500">Marital Status</div>
<div className="mt-1 font-medium flex flex-row gap-1 items-center"><Heart className="w-4 h-4 text-gray-500" />{employee.maritalStatus}</div>
</div>


<div className="p-4 rounded-lg border border-gray-100 bg-gray-50">
<div className="text-xs text-gray-500">Salary</div>
<div className="mt-1 font-medium flex flex-row gap-1 items-center"><Wallet className="w-4 h-4 text-gray-500" />₹ {employee.salary}</div>
</div>


<div className="sm:col-span-2 p-4 rounded-lg border border-gray-100 bg-white">
<div className="text-xs text-gray-500">Department</div>
<div className="mt-1 font-medium flex flex-row gap-1 items-center"><Building2 className="w-4 h-4 text-gray-500" />{employee.depart_name}</div>
</div>
</div>


<div className="mt-6 flex items-center justify-end gap-3">


<button onClick={()=> navigate('/employee-dashboard')}
className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow hover:opacity-95 flex flex-row gap-4 items-center"><ArrowLeft className="w-4 h-4 text-white" />Back
</button>
</div>
</div>
);
}

export default EmployeeProfile