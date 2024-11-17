import React from 'react'

const Footer = () => {
  return (
    <div className='text-white bg-slate-800 flex flex-col justify-center items-center fixed bottom-0 w-full'>
        
        <div className="logo font-bold text-2xl text-white">
            <span className='text-green-700'>&lt;</span>
            <span>Pass</span>
            <span className='text-green-500'>OP/&gt;</span>
        </div>

        <div className='flex justify-center items-center'>Created with
             <img className='w-7 mx-2' src="/icons/heart.png" alt="" />by Sarthak
        </div>
    </div>
  )
}

export default Footer
