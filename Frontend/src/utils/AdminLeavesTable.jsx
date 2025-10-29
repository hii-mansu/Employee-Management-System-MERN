import { useEffect, useState } from "react"
import axios from 'axios'

export const columns = [
    {
        name: "Leave no",
        selector: (row)=> row.sno
    },
    {
        name: "Employee name",
        selector: (row)=> row.name
    },
    {
        name: "From date",
        selector: (row)=> row.dateFrom
    },
    {
        name: "To date",
        selector: (row)=> row.dateTo
    },
    {
        name: "Leave Type",
        selector: (row)=> row.leaveType
    },
    {
        name: "Description",
        selector: (row)=> row.description
    },
    {
        name: "Status",
        selector: (row)=> row.status
    },
    {
        name: "Actions",
        selector: (row)=> row.action
    },
]


export const LeaveActioButtons = ({id})=>{

    const [statusCode, setStatusCode] = useState("");

    const handleChange = (e)=>{
        const {value} = e.target;
        setStatusCode(value);
        
    }

    useEffect(()=>{
            
            const SendUpdate = async ()=>{
                try {
                if(statusCode === "Approve" || statusCode === "Decline"){
                    const response = await axios.put(`http://localhost:5000/api/leave/edit/${id}`, {statusCode}, {
                        headers:{
                            "Authorization": `Bearer ${localStorage.getItem("token")}`
                        }
                    })

                    if(response.data.success){
                        console.log(response)
                        window.location.reload();
                    }
                }
            } catch (error) {
                if(error){
                    console.log(error.response)
                }
            }
            }

            SendUpdate();
        },[statusCode])



    return(
        <div className="flex flex-row gap-2 items-center">
            <button value="Approve" id="1" onClick={handleChange} className="bg-red-500 rounded px-2 py-1 text-white">Appruve</button>
            <button value="Decline" id="0" onClick={handleChange} className="bg-blue-500 rounded px-2 py-1 text-white">Decline</button>
        </div>
    )
}