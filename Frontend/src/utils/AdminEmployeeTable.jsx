import { useNavigate } from "react-router-dom"
import axios from "axios"
import { Delete, Edit, View } from "lucide-react";



export const columns = [
    {
        name: "Employee no",
        selector: (row)=> row.sno
    },
    {
        name: "Employee name",
        selector: (row)=> row.emp_name
    },
    {
        name: "Designation",
        selector: (row)=> row.designation
    },
    {
        name: "Department",
        selector: (row)=> row.depart_name
    },
    {
        name: "Actions",
        selector: (row)=> row.action
    },
]



export const EmpActionBtn = ({id})=>{
const navigate = useNavigate();

const handleDelete = async()=>{
    const confirmDelete = window.confirm("Do you want to delete ?");
    if(confirmDelete){
        try {
        const response = await axios.delete(`http://localhost:5000/api/employee/delete/${id}`, {
            headers:{
                "Authorization": `Bearer ${localStorage.getItem('token')}`
            }
        })
        if(response.data.success){
            console.log(response.data);
            window.location.reload();
        }
    } catch (error) {
        if(error.response){
            console.log(error.response);
        }
    }
    }
}
    return (
        <div className="flex flex-row gap-2 ">
            <button className='rounded-xl px-3 py-2 text-blue-500 hover:text-blue-700'
            onClick={()=> navigate(`/admin-dashboard/employees/edit/${id}`)}
            ><Edit/></button>
            <button className='rounded-xl px-3 py-2 text-blue-500 hover:text-blue-700'
            onClick={()=> navigate(`/admin-dashboard/employees/info/${id}`)}
            ><View/></button>
            <button onClick={handleDelete} className='rounded-xl px-3 py-2 text-red-400 hover:text-red-700'><Delete/></button>
        </div>
    )
}