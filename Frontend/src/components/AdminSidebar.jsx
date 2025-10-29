import React from 'react'
import {NavLink} from 'react-router-dom'
import {FaTachometerAlt, FaBuilding, FaCalendarAlt, FaCogs, FaMoneyBillWave, FaUsers} from 'react-icons/fa'
import EmpLogo from '../assets/EMS_EMP_Logo.jpg'
import { LogOut, User2, Users } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

const adminSidebar = () => {

  const {user, logout} = useAuth();
  const logoutHandle = ()=>{
      logout();
    }



  return (
    <div className='flex flex-col gap-3 left-0 top-0 bottom-0 h-screen w-[250px] fixed'>
        <div className='bg-blue-700 px-4 py-2 min-h-21 max-h-21 flex items-center'>
            <h1 className='text-3xl font-bold text-white flex flex-row gap-1 items-center'><Users/>E M S</h1>
        </div>
        <div className='h-[300px] w-full rounded-r-2xl flex flex-col gap-2 items-center p-4 border-[1px] border-blue-600 bg-gray-200 max-h-[250px]'>
          <img src={EmpLogo} alt="Profile" className='rounded-full w-[100px] border-2 border-blue-700' />
          <div className='flex flex-col items-center'>
            <h2 className='text-2xl font-semibold text-blue-500  flex flex-row gap-2 items-center'><User2/>{user.name}</h2>
            <p className='text-blue-500 text-sm'>{user.email}</p>
          </div>
          <button onClick={logoutHandle} className='bg-blue-600 px-3 py-2 rounded-xl w-full text-md text-white font-semibold flex flex-row gap-2 justify-center items-center'><LogOut/>Logout</button>
        </div>
        <div className='flex flex-col gap-4 border-blue-700 border-[1px] px-4 py-5 bg-gray-200 h-fit mb-5 rounded-r-2xl'>
            <NavLink to="/admin-dashboard" className={({isActive})=>`${isActive ? " bg-blue-700 text-white py-3 px-4" : " "} flex flex-row items-center py-2 px-3 gap-2 rounded-xl text-blue-700 hover:bg-blue-700 hover:text-white text-sm font-semibold`}>
            <FaTachometerAlt />
            <span>Dashboard</span>
            </NavLink>
            <NavLink to="/admin-dashboard/employees" className={({isActive})=>`${isActive ? " bg-blue-700 text-white py-3 px-4" : " "} flex flex-row items-center py-2 px-3 gap-2 rounded-xl text-blue-700 hover:bg-blue-700 hover:text-white text-sm font-semibold`}>
            <FaUsers />
            <span>Employees</span>
            </NavLink>
            <NavLink to="/admin-dashboard/departments" className={({isActive})=>`${isActive ? " bg-blue-700 text-white py-3 px-4" : " "} flex flex-row items-center py-2 px-3 gap-2 rounded-xl text-blue-700 hover:bg-blue-700 hover:text-white text-sm font-semibold`}>
            <FaBuilding />
            <span>Departments</span>
            </NavLink>
            <NavLink to="/admin-dashboard/leaves" className={({isActive})=>`${isActive ? " bg-blue-700 text-white py-3 px-4" : " "} flex flex-row items-center py-2 px-3 gap-2 rounded-xl text-blue-700 hover:bg-blue-700 hover:text-white text-sm font-semibold`}>
            <FaCalendarAlt />
            <span>Leaves</span>
            </NavLink>
            <NavLink to="/admin-dashboard/salary" className={({isActive})=>`${isActive ? " bg-blue-700 text-white py-3 px-4" : " "} flex flex-row items-center py-2 px-3 gap-2 rounded-xl text-blue-700 hover:bg-blue-700 hover:text-white text-sm font-semibold`}>
            <FaMoneyBillWave />
            <span>Salary</span>
            </NavLink>
        </div>
    </div>
  )
}

export default adminSidebar