'use client'
import React, { useEffect } from 'react'
import Link from 'next/link'

const Navbar = () => {
  const [isAuth, setIsAuth] = React.useState(false)

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isAuth');
    if (isLoggedIn) {
      setIsAuth(true);
    }
  },[])

  const handleLogout = () => {
    localStorage.removeItem('isAuth');
    setIsAuth(false);
    window.location.href = '/';
  }
  return (
    <nav className='sticky top-2 font-mono flex justify-between mt-1 mx-2 p-2 bg-black text-white px-8 items-center'>
        <div className='text-3xl font-extrabold flex-none p-3'><h1>UM</h1></div>

        <ul className='flex gap-4'>
          {isAuth ? (
            <>
            <li className='bg-gray-500 flex-auto w-full h-13 p-3 border border-white '><Link href="/logout" 
            onClick={handleLogout} >LOGOUT</Link></li>
            </>
          ) : (
            <>
              <li className='bg-gray-500 flex-auto w-full h-13 p-3 border border-white '><Link href="/pages/login">LOGIN</Link></li>
              <li className='bg-gray-500 flex-auto w-full h-13 p-3 border border-white '><Link href="/pages/register">REGISTER</Link></li>
            </>
          )}

        </ul>
      
    </nav>
  )
}

export default Navbar
