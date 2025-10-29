import React from 'react'
import SalaryImage from '../../assets/EMS_Salary.jpg'

const MyCardDash = ({image, title, value}) => {
  return (
    <div className="bg-yellow-500 w-full h-[135px] bg-cover bg-top rounded-xl overflow-hidden flex flex-col gap-2 p-2"
    style={{ backgroundImage: `url(${image})` }}
    >
        <h2 className='text-5xl font-bold text-gray-200'>{value}</h2>
        <h2 className='text-gray-200 text-sm'>{title}</h2>
    </div>
  )
}

export default MyCardDash