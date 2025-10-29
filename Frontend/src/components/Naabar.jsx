import React from 'react'
import {useAuth} from '../context/AuthContext'
import { LogOut } from 'lucide-react';

const Naabar = () => {
    const {user, logout} = useAuth();

    const logoutHandle = ()=>{
      logout();
    }
  return (
    <div className='bg-blue-700 h-21 px-4 py-2 flex flex-row items-center justify-between'>
        <p className='text-xl text-white font-semibold'>Welcome {user.name}</p>
        <button onClick={logoutHandle} className='px-2 py-2 bg-white text-blue-700 rounded text-sm font-semibold hover:bg-blue-950 hover:text-white flex flex-row gap-2 items-center'><LogOut/>Logout</button>
    </div>
  )
}

export default Naabar