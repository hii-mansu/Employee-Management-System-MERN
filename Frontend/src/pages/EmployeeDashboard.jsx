import React from 'react'
import {useAuth} from '../context/AuthContext'
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from '../components/Naabar';
import EmployeeSideBar from '../components/Departments/Employee/EmployeeSideBar';

const EmployeeDashboard = () => {
  const {user, loading} = useAuth();
  const navigate = useNavigate();
  if(loading){
    return <div>Loading......</div>
  }
  if(!user){
    navigate('/login');
  }
  return (
    <div>
      <EmployeeSideBar/>
      <div className='flex-1 ml-[200px] h-screen'>
        <Navbar/>
        <Outlet/>
      </div>
    </div>
  )
}

export default EmployeeDashboard