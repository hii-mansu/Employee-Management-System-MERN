import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const EmployeeDashboardindex = () => {
  const navigate = useNavigate();
  useEffect(()=>{
    navigate('/employee-dashboard/profile')
  },[])
  return (
    <div>EmployeeDashboard</div>
  )
}

export default EmployeeDashboardindex