import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { useAuth } from '../../../context/AuthContext';
import { columns } from '../../../utils/EmployeeLeaveTable'
import axios from 'axios';
import { Link } from 'react-router-dom'
import { MoveLeft, Plus } from 'lucide-react';

const LeavesDashboard = () => {

    const {user} = useAuth();
    const id = user._id;
    const [leaveData, setLeaveData] = useState([]);
    

    useEffect(()=>{
        const fatchSalary = async()=>{
            try {
                const response = await axios.get(`http://localhost:5000/api/leave/getOne/${id}`, {
                    headers:{
                        "Authorization":`Bearer ${localStorage.getItem("token")}`
                    }
                })
                if(response.data.success){
                    console.log(response)
                    let sno =1;
                    const tempDetails = response.data.leaves.map((map)=>({
                        name:map.name,
                        dateFrom:map.dateFrom,
                        dateTo:map.dateTo,
                        leaveType:map.leaveType,
                        description:map.description,
                        status:map.status,
                        sno:sno++,
                    }))
                    setLeaveData(tempDetails);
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
        <h1 className='text-xl text-blue-700 font-semibold'>Your leave applications</h1>
        <div className='flex flex-row gap-3'>
          <Link to='/employee-dashboard' className='rounded-xl px-3 py-2 bg-blue-500 text-white hover:bg-blue-500 flex flex-row gap-2 items-center'><MoveLeft/>Back</Link>
          <Link to='/employee-dashboard/leaves/add' className='rounded-xl px-3 py-2 bg-blue-500 text-white hover:bg-blue-500  flex flex-row gap-2 items-center'><Plus/>Apply leave</Link>
        </div>

    </div>
        <DataTable columns={columns} data={leaveData} pagination/>
    </div>
  )
}

export default LeavesDashboard