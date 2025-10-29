import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'


const EditDepartment = () => {
    
    const [department, setDepartment] = useState({
        depart_name:"",
        description:""
    });
    const [loadingDep, setLoadingDep] = useState(false);
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
    const getOneDepartment = async()=>{
        setLoadingDep(true)
        try {
        const response = await axios.get(`http://localhost:5000/api/department/get/${id}`,
            {
                headers:{
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            }
         )

         if(response.data.success){
            console.log(response.data);
            setDepartment(response.data.depDetails)
         }
    } catch (error) {
        if(error.response){
            console.log(error.response.data)
        }
    } finally{
        setLoadingDep(false);
    }
    }
    getOneDepartment();
},[])

const handleChange = (e)=>{
    const {name, value} = e.target;
    setDepartment({...department, [name]: value});
}

const submitHandler = async(e)=>{
    e.preventDefault();
    try {
        const response = await axios.put(`http://localhost:5000/api/department/edit/${id}`, department, {
            headers:{
                'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
        });
        if(response.data.success){
            console.log(response.data);
            setDepartment(response.data.depDetails);
            navigate('/admin-dashboard/departments')
        }
    } catch (error) {
       if(error.response){
            console.log(error.response.data)
        } 
    }
}
  return (
    <>{loadingDep? <div>Loading....</div> :
    <div className='flex flex-col max-w-fit mx-auto mt-[100px] gap-4 items-center justify-center p-4 rounded-xl border-2 border-blue-600'>
        <h2 className='tetx-xl font-bold text-blue-600'>Edit Department</h2>
        <form onSubmit={submitHandler} className='flex flex-col gap-2'>
            <div className='flex flex-col gap-1 '>
                <label htmlFor="depart_name" className='text-sm font-semibold'>Name <span className='text-[10px] text-red-500'>Error</span></label>
                <input value={department.depart_name} onChange={handleChange} className='outline-0 rounded-xl px-3 py-1 border-2 border-gray-500 text-gray-800' type="text" name='depart_name' placeholder='Department name' />
            </div>
            <div className='flex flex-col gap-1 '>
                <label htmlFor="description" className='text-sm font-semibold'>Description</label>
                <textarea value={department.description} onChange={handleChange} name='description' className='rounded-xl px-3 py-1 border-2 border-gray-500 text-gray-800' placeholder='Department description' rows='4' />
            </div>
            <button type='submit' className='rounded-xl px-3 py-2 bg-blue-600 text-white hover:bg-blue-500'>Add Department</button>
        </form>
    </div>}</>
  )
}

export default EditDepartment