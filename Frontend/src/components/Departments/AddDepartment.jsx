import React, { useState } from 'react'
import axiox from 'axios'
import { useNavigate } from 'react-router-dom'

const AddDepartment = () => {
    const navigate = useNavigate();
    const [resMsg, setResMsg] = useState("");
    const [department , setDepartment] = useState({
        depart_name:"",
        description:""
    });
    const changeHandle = (e)=>{
        const {name, value} = e.target;
        setDepartment({...department, [name]:value});
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();
        try {
            const res = await axiox.post('http://localhost:5000/api/department/add', department, {
                headers:{
                    "Authorization": `Bearer ${localStorage.getItem('token')}`
                }
            })
            console.log(res.data);
            if(res.data.success){
                alert(res.data.message);
                setResMsg(res.data.message);
                navigate('/admin-dashboard/departments');
            }
        } catch (error) {
            if(error.response){
                setResMsg(error.response.data.error)
                console.log(error.response.data);
            }
        }
    }
  return (
    <div className='flex flex-col max-w-fit mx-auto mt-[100px] gap-4 items-center justify-center p-4 rounded-xl border-2 border-blue-600'>
        <h2 className='tetx-xl font-bold text-blue-600'>Add Department</h2>
        <form onSubmit={handleSubmit} className='flex flex-col gap-2'>
            <div className='flex flex-col gap-1 '>
                <label htmlFor="depart_name" className='text-sm font-semibold'>Name <span className='text-[10px] text-red-500'>{resMsg}</span></label>
                <input onChange={changeHandle} className='outline-0 rounded-xl px-3 py-1 border-2 border-gray-500 text-gray-800' type="text" name='depart_name' placeholder='Department name' />
            </div>
            <div className='flex flex-col gap-1 '>
                <label htmlFor="description" className='text-sm font-semibold'>Description</label>
                <textarea onChange={changeHandle} name='description' className='rounded-xl px-3 py-1 border-2 border-gray-500 text-gray-800' placeholder='Department description' rows='4' />
            </div>
            <button type='submit' className='rounded-xl px-3 py-2 bg-blue-600 text-white hover:bg-blue-500'>Add Department</button>
        </form>
    </div>
  )
}

export default AddDepartment