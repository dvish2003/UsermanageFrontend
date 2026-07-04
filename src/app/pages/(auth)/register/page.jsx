'use client'
import { apiClient } from '../../../../service/apiClient'
import React from 'react'

const RegisterPage = () => {
  const [formUser, setFormUser] = React.useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })


  const validateForm = () => {
    const { username, email, password, confirmPassword } = formUser;
    if (!username || !email || !password || !confirmPassword) {
      alert('Please fill in all fields');
      return false;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return false;
    }
    return true;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      //submit form data to backend
      const user = {
        username: formUser.username,
        email: formUser.email,
        password: formUser.password
      }
      const response = await apiClient('/auth/register', 'POST', user);

     if(!response.user){
      alert('Registration failed. Please try again.');
     }
     alert('Registration successful! Please login.');
     window.location.href = '/pages/login';
    }
  }

  return (
    <div className='flex flex-col gap-4'>
      <div>

      <h1 className='text-5xl font-bold'>Register Page</h1>
      </div>
      <div>
        <form action="" className='w-auto flex flex-col gap-4 border border-black p-4 rounded-md' onSubmit={handleSubmit}>
          <label htmlFor="username" className='font-bold'>Username:</label>
          <input type="text" id="username" name="username" className='font-bold border-b' placeholder="Username" onChange={(e) => setFormUser({...formUser, username: e.target.value})} />
          <label htmlFor="email" className='font-bold'>Email:</label>
          <input type="email" id="email" name="email" className='font-bold border-b' placeholder="Email" onChange={(e) => setFormUser({...formUser, email: e.target.value})} />
          <label htmlFor="password" className='font-bold'>Password:</label>
          <input type="password" id="password" name="password" className='font-bold border-b' placeholder="Password" onChange={(e) => setFormUser({...formUser, password: e.target.value})} />
          <label htmlFor="confirmPassword" className='font-bold'>Confirm Password:</label>
          <input type="password" id="confirmPassword" name="confirmPassword" className='font-bold border-b' placeholder="Confirm Password" onChange={(e) => setFormUser({...formUser, confirmPassword: e.target.value})} />
          <button type="submit" className='bg-black text-white p-4 text-2xl border hover:bg-white hover:text-black hover:border-black'>Register</button>
        </form>
      </div>
    </div>
  )
}

export default RegisterPage
