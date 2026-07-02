import React from 'react'
import { LuGraduationCap } from "react-icons/lu";


const EducationCard = (props) => {
  return (
    <div className='h-50 w-40 shrink-0 text-white py-3 px-2 rounded-2xl shadow-2xl shadow-black border-b-[0.5px] border-r-[0.5px] sm:h-50 hover:scale-105 transition duration-200 md:w-80 flex items-center flex-col'>
        <div className='h-10 w-12 flex items-center justify-center text-3xl'>
        {props.icons }
        </div>
        <h3 className='text-xl my-1 text-gray-300 font-bold'>{props.edu}</h3>
        <p className='mt-5 text-lg text-gray-300'>{props.data}</p>
    </div>
  )
}

export default EducationCard