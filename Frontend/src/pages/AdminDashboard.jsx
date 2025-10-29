import React from 'react'
import {useAuth} from '../context/AuthContext'
import { Outlet, useNavigate } from "react-router-dom";
import AdminSidebar from '../components/adminSidebar';
import Navbar from '../components/Naabar';

const AdminDashboard = () => {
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
      <AdminSidebar/>
      <div className='flex-1 ml-[250px] h-screen'>
        <Navbar/>
        <Outlet/>
      </div>
    </div>
  )
}

export default AdminDashboard