import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DataTable from 'react-data-table-component'
import { columns, DepartActionBtn  } from '../../utils/DepartmentTableRow'
import axios from 'axios'
import { Plus } from 'lucide-react'

const Department = () => {

  const [fatchdepartments, setFatchdepartments] = useState([]);
  const [depLoading, setDepLoading] = useState(false);

  useEffect(()=>{
    setDepLoading(true);
    const getDepartments = async()=>{
      try {
        const response = await axios.get('http://localhost:5000/api/department', {
          headers:{
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        })
        if(response.data.success){
          console.log(response.data);
          let sno = 1;
          const depList = await response.data.departments.map((dep)=>(
            {
              _id:dep._id,
              dep_name:dep.depart_name,
              sno: sno++,
              action: (<DepartActionBtn id={dep._id}/>)
            }
          ))
          setFatchdepartments(depList);
        }
      } catch (error) {
        if(error.response){
          console.log(error.response);
        }
      }
      finally{
        setDepLoading(false);
      }
    }
    getDepartments();
  },[])

  return (
    <>{depLoading ? <div>Loading.....</div> : 
  <div className='w-full flex flex-col gap-4'>
    <div className='flex flex-col gap-2 px-4 py-2'>
        <h1 className='text-xl text-blue-700 font-semibold'>Manage Departments</h1>
        <div className='flex flex-row justify-between items-center'>
            <input className='rounded-xl min-w-[217px] px-4 py-2 text-sm outline-0 border-2 border-blue-600' type="text" placeholder='Search departments by name' />
            <Link to='/admin-dashboard/add-departments' className='rounded-xl px-3 py-2 bg-blue-600 text-white hover:bg-blue-500 flex flex-row gap-2 items-center'><Plus/> Add Department</Link>
        </div>

    </div>

    <DataTable columns={columns} data={fatchdepartments} pagination/>
  </div> } </>
  )
}

export default Department