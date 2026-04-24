import React, { useState } from 'react'

const Header = (props) => {
  const[username, setUsername] = useState('')
  // if (!data) {
  //   setUsername('Admin')
  // } else {
  //   setUsername(data.firstName)
  // }

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    // window.location.reload()   //reload kr deta h and then login page pr wapas le aata h
    props.changeUser('')
  }


  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>Hello <br /><span className='text-3xl font-semibold'>{props.data.firstName} 👋</span></h1>
      <button onClick={logOutUser} className='bg-red-800 text-lg px-3 py-1 rounded-sm font-medium'>Log Out</button>
    </div>
  )
}

export default Header
