import React from 'react'

const AdminDashCard = ({icon, text, num, color}) => {
  return (
    <div className='rounded-xl overflow-hidden bg-gray-300 hover:bg-gray-50 hover:border-r-2 hover:border-blue-600 flex flex-row gap-2 items-center w-[300px]'>
        <div className={`${color} text-white text-[35px] p-4 rounded-xl`}>{icon}</div>
        <div className='flex flex-col justify-center px-3 py-2'>
            <p className='text-[19px] font-semibold text-gray-800'>{text}</p>
            <p className='text-[15px] font-semibold text-gray-700'>{num}</p>
        </div>
    </div>
  )
}

export default AdminDashCard