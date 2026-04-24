import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
  const {userData, setUserData} = useContext(AuthContext)
  return (
    <div className='mx-[10%] bg-zinc-800 p-5 mt-5 rounded h-50'>
      <div className='bg-purple-400 py-2 px-4 flex justify-between rounded mb-2'>
        <h2 className='w-1/5 font-semibold'>User</h2>
        <h3 className='w-1/5 font-semibold'>New Task</h3>
        <h3 className='w-1/5 font-semibold'>Active Task</h3>
        <h3 className='w-1/5 font-semibold'>Completed Task</h3>
        <h3 className='w-1/5 font-semibold'>Failed Task</h3>
      </div>
      <div className='h-[80%] overflow-auto'>
        {userData.map(function(elem, idx) {
        return <div key={idx} className='py-2 px-4 flex justify-between rounded mb-2 border-1 border-red-300'>
        <h2 className='w-1/5'>{elem.firstName}</h2>
        <h3 className='w-1/5'>{elem.taskCount.newTask}</h3>
        <h3 className='w-1/5'>{elem.taskCount.active}</h3>
        <h3 className='w-1/5'>{elem.taskCount.completed}</h3>
        <h3 className='w-1/5'>{elem.taskCount.failed}</h3>
      </div>
      })} 
      </div>
    </div>
  )
}

export default AllTask
