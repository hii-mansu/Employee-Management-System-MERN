import React from 'react'
import {NavLink} from 'react-router-dom'
import {FaTachometerAlt, FaBuilding, FaCalendarAlt, FaCogs, FaMoneyBillWave, FaUsers} from 'react-icons/fa'
import { Users } from 'lucide-react'

const EmployeeSideBar = () => {



  return (
    <div className='flex flex-col left-0 top-0 bottom-0 h-screen w-[200px] fixed'>
        <div className='bg-blue-700 px-4 py-2 min-h-21 max-h-21 flex items-center'>
            <h1 className='text-3xl font-bold text-white flex flex-row gap-2 items-center'><Users/>E M S</h1>
        </div>
        <div className='flex flex-col gap-4 px-4 py-2 bg-gray-200 h-screen'>
            <NavLink to="/employee-dashboard/profile" className={({isActive})=>`${isActive ? " bg-blue-700 text-white py-3 px-4" : " "} flex flex-row items-center py-2 px-3 gap-2 rounded-xl text-blue-700 hover:bg-blue-700 hover:text-white text-sm font-semibold`}>
            <FaUsers />
            <span>Profile</span>
            </NavLink>
            <NavLink to="/employee-dashboard/salary" className='flex flex-row items-center py-2 px-3 gap-2 rounded-xl text-blue-700 hover:bg-blue-700 hover:text-white text-sm font-semibold'>
            <FaBuilding />
            <span>Salary</span>
            </NavLink>
            <NavLink to="/employee-dashboard/leaves" className='flex flex-row items-center py-2 px-3 gap-2 rounded-xl text-blue-700 hover:bg-blue-700 hover:text-white text-sm font-semibold'>
            <FaCalendarAlt />
            <span>Leaves</span>
            </NavLink>
            <NavLink to="/employee-dashboard/setting" className='flex flex-row items-center py-2 px-3 gap-2 rounded-xl text-blue-700 hover:bg-blue-700 hover:text-white text-sm font-semibold'>
            <FaMoneyBillWave />
            <span>Setting</span>
            </NavLink>
        </div>
    </div>
  )
}

export default EmployeeSideBar