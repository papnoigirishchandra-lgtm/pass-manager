import React from 'react'

const footer = () => {
    return (
        <div className='bg-purple-400 text-white pb-1 flex flex-col justify-center items-center '>
            <div className='logo font-bold text-2xl text-black'>
                <span className='text-green-500'>&lt;</span>
                Pass<span className='text-green-700'>OP/&gt;</span>
            </div>
            <div className='flex gap-4'>
                created with    <img  className='w-6' src="/heart.png" alt="" />    by Girish chandra
                
            </div>
        </div>
    )
}

export default footer
