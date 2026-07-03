import React from 'react'

const Navbar = () => {
  return (
    <nav className='sticky top-2 font-mono flex justify-between mt-1 mx-2 p-2 bg-black text-white px-8 items-center'>
        <div className='text-3xl font-extrabold flex-none p-3'><h1>UM</h1></div>

        <ul className='flex gap-4'>
            <li className='bg-gray-500 flex-auto w-full h-13 p-3 border border-white '>LOGIN</li>
            <li className='bg-gray-500 flex-auto w-full h-13 p-3 border border-white '>REGISTER</li>
        </ul>
      
    </nav>
  )
}

export default Navbar
