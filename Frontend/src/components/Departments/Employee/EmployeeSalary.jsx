import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { useAuth } from '../../../context/AuthContext';
import { columns } from '../../../utils/EmployeeSalaryTable'
import axios from 'axios';
import { Link } from 'react-router-dom'
import { MoveLeft } from 'lucide-react';

const EmployeeSalary = () => {

    const {user} = useAuth();
    const id = user._id;
    const [salaryData, setSalaryData] = useState([]);
    

    useEffect(()=>{
        const fatchSalary = async()=>{
            try {
                const response = await axios.get(`http://localhost:5000/api/salary/getOne/${id}`, {
                    headers:{
                        "Authorization":`Bearer ${localStorage.getItem("token")}`
                    }
                })
                if(response.data.success){
                    console.log(response.data)
                    let sno =1;
                    const tempDetails = response.data.salaries.map((map)=>({
                        salary:map.salary,
                        bonus:map.bonus,
                        deduction:map.deduction,
                        total:map.total,
                        date:map.date,
                        sno:sno++,
                        name:map.mainUserId.name,
                    }))
                    setSalaryData(tempDetails);
                }
            } catch (error) {
                if(error){
                    console.log(error.response)
                }
            }
        }
        fatchSalary();
    },[])
  return (
    <div className='flex flex-col gap-4 p-4'>
        <div className='flex flex-row justify-between items-center gap-2 px-4 py-2'>
        <h1 className='text-xl text-blue-700 font-semibold'>Your salaries</h1>
        <Link to='/employee-dashboard' className='rounded-xl px-3 py-2 bg-blue-600 text-white hover:bg-blue-500 flex flex-row gap-2 items-center'><MoveLeft/>Back</Link>

    </div>
        <DataTable columns={columns} data={salaryData} pagination/>
    </div>
  )
}

export default EmployeeSalary