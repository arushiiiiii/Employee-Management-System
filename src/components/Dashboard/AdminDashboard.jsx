import React from 'react'
import Header from '../Other/Header'
import CreateTask from '../Other/CreateTask'
import AllTask from '../Other/AllTask'

const AdminDashboard = (props) => {
  return (
    <div className='bg-[#1C1C1C] w-full h-screen py-12 px-6'>
      <Header changeUser={props.changeUser} data={props.data}/>
      <CreateTask changeUser={props.changeUser} />
      <AllTask changeUser={props.changeUser} />
    </div>
  )
}

export default AdminDashboard
