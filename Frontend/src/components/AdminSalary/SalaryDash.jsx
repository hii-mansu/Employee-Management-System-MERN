import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import DataTable from 'react-data-table-component';
import { columns } from '../../utils/AdminSalaryTable';
import { Plus } from 'lucide-react';

const SalaryDash = () => {

  const [salaryFullDetails, setSalaryFullDetails] = useState([]);

  useEffect(()=>{
    const fatchSalaries = async()=>{
      try {
        const response = await axios.get('http://localhost:5000/api/salary/salaries',{
          headers:{
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          }
        })

        if(response.data.success){
          console.log(response)
          let sno = 1;
          const fatchedSalaries = await response.data.salaryList.map((map)=>({
            name:map.mainUserId.name,
            department:map.department.depart_name,
            salary:map.salary,
            bonus:map.bonus,
            deduction:map.deduction,
            total:map.total,
            date:map.date,
            sno: sno++
          }))

          setSalaryFullDetails(fatchedSalaries);
        }
      } catch (error) {
        if(error){
          console.log(error.response)
        }
      }
    }
    fatchSalaries();
  },[])

  return (
    

    <div className='flex flex-col gap-4 p-4'>
      <div className='flex flex-col gap-2 px-4 py-2'>
        <h1 className='text-xl text-blue-700 font-semibold'>Manage Employee Salaries</h1>
        <div className='flex flex-row justify-between items-center'>
            <input className='rounded-xl min-w-[217px] px-4 py-2 text-sm outline-0 border-2 border-blue-600' type="text" placeholder='Search salary by employee name' />
            <Link to='/admin-dashboard/salary/add' className='rounded-xl px-3 py-2 bg-blue-600 text-white hover:bg-blue-500 flex flex-row gap-2 items-center'><Plus/>Add Salary</Link>
        </div>

    </div>
    <DataTable columns={columns} data={salaryFullDetails} />
    </div>


  )
}

export default SalaryDash