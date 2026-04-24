import React, { useState } from 'react'

const Login = ({handleLogin}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email, password)
        setEmail("")
        setPassword("")
        
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center bg-zinc-900'>
      <div className='border-2 border-emerald-700 p-15 rounded-md'>
        <form
        onSubmit={(e) => {
            submitHandler(e)
        }}
         className='flex flex-col items-center justify-center' action="">
            <input value={email}
            onChange={(e) => {
                setEmail(e.target.value)
            }} required className='text-black outline-none bg-transparent placeholder:text-base border-2 border-emerald-700 text-xl rounded-full px-3 py-1 mb-3' type="email" placeholder='Enter your Email'/>


            <input value={password}
            onChange={(e) => {
                setPassword(e.target.value)
            }} required className='text-black outline-none border-2 border-emerald-700 text-xl rounded-full px-3 py-1 mb-7 placeholder:text-base' type="password" placeholder='Enter Password'/>
            <button className='bg-emerald-500 w-full text-base rounded-full px-5 py-1 hover:bg-emerald-600'>Log In</button>
        </form>
      </div>
    </div>
  )
}

export default Login
