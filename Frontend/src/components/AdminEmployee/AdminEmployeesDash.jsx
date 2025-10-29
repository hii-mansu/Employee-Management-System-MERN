import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import DataTable from 'react-data-table-component'  
import { Link } from 'react-router-dom'
import { columns, EmpActionBtn  } from '../../utils/AdminEmployeeTable'
import axios from 'axios'
import { Plus } from 'lucide-react';

const AdminEmployees = () => {

  const [fatchemp, setFatchemp] = useState([]);
  const [empLoading, setEmpLoading] = useState(false);

  useEffect(()=>{
    setEmpLoading(true);
    const getEmps = async()=>{
      try {
        const response = await axios.get('http://localhost:5000/api/employee', {
          headers:{
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        })
        if(response.data.success){
          console.log(response.data);
          let sno = 1;
          const EmpList = await response.data.fatchedEmployees.map((emp)=>(
            {
              _id:emp._id,
              emp_name:emp.userId.name,
              designation:emp.designation,
              depart_name:emp.department.depart_name,
              sno: sno++,
              action: (<EmpActionBtn id={emp.userId._id}/>)
            }
          ))
          setFatchemp(EmpList);
        }
      } catch (error) {
        if(error.response){
          console.log(error.response);
        }
      }
      finally{
        setEmpLoading(false);
      }
    }
    getEmps();
  },[])


  return (
    <div className='flex flex-col gap-4 p-4'>
      <div className='flex flex-col gap-2 px-4 py-2'>
        <h1 className='text-xl text-blue-700 font-semibold'>Manage Employees</h1>
        <div className='flex flex-row justify-between items-center'>
            <input className='rounded-xl min-w-[217px] px-4 py-2 text-sm outline-0 border-2 border-blue-600' type="text" placeholder='Search employee by name' />
            <Link to='/admin-dashboard/add-employee' className='rounded-xl px-3 py-2 bg-blue-600 text-white hover:bg-blue-500 flex flex-row gap-2 items-center'><Plus/>Add Employee</Link>
        </div>

    </div>

    <DataTable columns={columns} data={fatchemp} pagination/>
    </div>
  )
}

export default AdminEmployees