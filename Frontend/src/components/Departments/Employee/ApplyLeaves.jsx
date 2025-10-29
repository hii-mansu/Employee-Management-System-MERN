import React, { useEffect, useState } from "react";
import { Calendar, FileText, StickyNote } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";



const ApplyLeaves = () => {

    const {user} = useAuth();
    const navigate = useNavigate();

  const [formData, setFormData] = useState({
    leaveType: "",
    dateFrom: "",
    dateTo: "",
    description: "",
    userId: "",
    name: "",
  });

  const leaveTypes = [
    "Sick Leave",
    "Casual Leave",
    "Earned Leave",
    "Maternity Leave",
    "Paternity Leave",
  ];

  
    const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value, userId:user._id, name:user.name }));
  };
    

  const submitHandler = async(e) => {
    e.preventDefault();
    console.log("Leave Form Submitted:", formData);
    try {
        const response = await axios.post('http://localhost:5000/api/leave/add', formData, {
            headers:{
                "Authorization":`Bearer ${localStorage.getItem("token")}`
            }
        })
        if(response.data.success){
            console.log(response.data)
            navigate('/employee-dashboard/leaves')
        }
    } catch (error) {
        if(error){
            console.log(error.response)
        }
    }
  };

  return (
    <div className="flex flex-col h-auto max-w-2xl mx-auto mt-12 gap-6 p-6 rounded-2xl border shadow-md">
      <h2 className="text-xl font-semibold text-gray-700">Apply for Leave</h2>

      <form onSubmit={submitHandler} className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-gray-500" />
          <div className="flex flex-col flex-1">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Leave Type
            </label>
            <select
              name="leaveType"
              value={formData.leaveType}
              onChange={onChangeHandler}
              className="p-2 border rounded-lg"
              required
            >
              <option>Select</option>
              {leaveTypes.map((type, idx) => (
                <option key={idx} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-gray-500" />
          <div className="flex flex-col flex-1">
            <label className="text-sm font-medium text-gray-600 mb-1">
              From Date
            </label>
            <input
              type="date"
              name="dateFrom"
              value={formData.dateFrom}
              onChange={onChangeHandler}
              className="p-2 border rounded-lg"
              required
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-gray-500" />
          <div className="flex flex-col flex-1">
            <label className="text-sm font-medium text-gray-600 mb-1">
              To Date
            </label>
            <input
              type="date"
              name="dateTo"
              value={formData.dateTo}
              onChange={onChangeHandler}
              className="p-2 border rounded-lg"
              required
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <StickyNote className="w-5 h-5 text-gray-500" />
          <div className="flex flex-col flex-1">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={onChangeHandler}
              rows="3"
              className="p-2 border rounded-lg"
              placeholder="Reason for leave..."
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >
          Submit Leave Request
        </button>
      </form>
    </div>
  );
};

export default ApplyLeaves