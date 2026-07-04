'use client'
import { apiClient } from '../../../../service/apiClient'
import React from 'react'

const LoginPage = () => {
  const[fromUser,setFormUser] = React.useState({
    email:'',
    password:''
  })
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormUser((prevState) => ({
      ...prevState,
      [name]: value
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission logic here
    const response = await apiClient('/auth/login', 'POST', fromUser);
    console.log(response);
    if(!response.user) {
      alert('Login failed. Please try again.');
     }else{
       alert('Login successful!');
     window.location.href = '/pages/users';
     localStorage.setItem('isAuth', true);
     }
  }
  return (
    <div className='flex flex-col gap-4'>
      <div>

      <h1 className='text-5xl font-bold'>Login Page</h1>
      </div>
      <div>
        <form action="" className='w-auto flex flex-col gap-4 border border-black p-4 rounded-md' onSubmit={handleSubmit}>
           <label htmlFor="email" className='font-bold'>Email:</label>
          <input type="email" id="email" name="email" className='font-bold border-b' placeholder="Email" onChange={handleChange} />
          <label htmlFor="password" className='font-bold'>Password:</label>
          <input type="password" id="password" name="password" className='font-bold border-b' placeholder="Password" onChange={handleChange} />
            <button type="submit" className='bg-black text-white p-4 text-2xl border hover:bg-white hover:text-black hover:border-black'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
