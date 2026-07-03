import React from 'react'

const RegisterPage = () => {
  return (
    <div className='flex flex-col gap-4'>
      <div>

      <h1 className='text-5xl font-bold'>Register Page</h1>
      </div>
      <div>
        <form action="" className='w-auto flex flex-col gap-4 border border-black p-4 rounded-md'>
          <label htmlFor="username" className='font-bold'>Username:</label>
          <input type="text" id="username" className='font-bold border-b' placeholder="Username" />
          <label htmlFor="email" className='font-bold'>Email:</label>
          <input type="email" id="email" className='font-bold border-b' placeholder="Email" />
          <label htmlFor="password" className='font-bold'>Password:</label>
          <input type="password" id="password" className='font-bold border-b' placeholder="Password" />
          <label htmlFor="confirmPassword" className='font-bold'>Confirm Password:</label>
          <input type="password" id="confirmPassword" className='font-bold border-b' placeholder="Confirm Password" />
          <button type="submit" className='bg-black text-white p-4 text-2xl border hover:bg-white hover:text-black hover:border-black'>Register</button>
        </form>
      </div>
    </div>
  )
}

export default RegisterPage
