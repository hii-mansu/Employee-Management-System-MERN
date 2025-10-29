import { useNavigate } from "react-router-dom"
import axios from "axios"
import { Delete, Edit } from "lucide-react";



export const columns = [
    {
        name: "S no",
        selector: (row)=> row.sno
    },
    {
        name: "Department name",
        selector: (row)=> row.dep_name
    },
    {
        name: "Actions",
        selector: (row)=> row.action
    },
]



export const DepartActionBtn = ({id})=>{
const navigate = useNavigate();

const handleDelete = async()=>{
    const confirmDelete = window.confirm("Do you want to delete ?");
    if(confirmDelete){
        try {
        const response = await axios.delete(`http://localhost:5000/api/department/delete/${id}`, {
            headers:{
                "Authorization": `Bearer ${localStorage.getItem('token')}`
            }
        })
        if(response.data.success){
            console.log(response.data)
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
            <button className='rounded-xl px-3 py-2 bg-blue-600 text-white hover:bg-blue-500'
            onClick={()=> navigate(`/admin-dashboard/departments/${id}`)}
            ><Edit/></button>
            <button onClick={handleDelete} className='rounded-xl px-3 py-2 bg-red-500 text-white hover:bg-red-400'><Delete/></button>
        </div>
    )
}