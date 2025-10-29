import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import axios from 'axios';
import { Link } from 'react-router-dom'
import { columns, LeaveActioButtons } from '../../utils/AdminLeavesTable';
import { MoveLeft } from 'lucide-react';

const LeaveDashboard = () => {

    const [leaveData, setLeaveData] = useState([]);
    

    useEffect(()=>{
        const fatchSalary = async()=>{
            try {
                const response = await axios.get(`http://localhost:5000/api/leave/get`, {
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
                        action:(<LeaveActioButtons id={map._id}/>)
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
        <h1 className='text-xl text-blue-700 font-semibold'>All leave applications</h1>
          <Link to='/admin-dashboard' className='rounded-xl px-3 py-2 bg-blue-500 text-white hover:bg-blue-500 flex flex-row gap-2 items-center'><MoveLeft/>Back</Link>

    </div>
        <DataTable columns={columns} data={leaveData} pagination/>
    </div>
  )
}

export default LeaveDashboard