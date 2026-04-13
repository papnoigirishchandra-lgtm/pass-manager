import React from 'react'

const navbar = () => {
  return (
    <nav className='bg-purple-200 flex justify-between p-3  '>
      <div className='logo font-bold max-[620px]:text-xl text-2xl text-black'>
        <span className='text-green-500'>&lt;</span>
        Pass<span className='text-green-500'>OP/&gt;</span>
      </div>
      <ul>
        <li className='flex gap-5  max-[620px]:gap-2 max-[620px]:text-sm max-[620px]:flex-wrap'>
         
          <button className='flex max-[620px]:text-sm'>
            <img className='h-7' src="/github.svg" alt="" />
            <p className='pt-2'>github</p>
          </button>
        </li>
      </ul>

    </nav>
  )
}

export default navbar
