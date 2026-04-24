import React from 'react'
import Header from '../Other/Header'
import Taskbox from '../Other/Taskbox'
import Tasklist from '../TaskList/Tasklist'

const EmployeeDashboard = (props) => {
  return (
    <div className='bg-[#1C1C1C] w-full h-screen py-12 px-6'>
      <Header changeUser={props.changeUser} data={props.data} />
      <Taskbox data={props.data} />
      <Tasklist data={props.data} />
    </div>
  )
}

export default EmployeeDashboard
