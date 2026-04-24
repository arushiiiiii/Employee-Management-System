import React from 'react'

const Taskbox = ({data}) => {
  return (
    <div className='flex justify-between gap-5 mt-12 whitespace-nowrap'>
      <div className='px-10 py-5 w-[25%] bg-red-400 rounded-xl'>
        <h2 className='text-3xl font-bold'>{data.taskCount.newTask}</h2>
        <h3 className='text-xl font-medium mt-2'>New Task</h3>
      </div>

      <div className='px-10 py-5 w-[25%] bg-purple-400 rounded-xl'>
        <h2 className='text-3xl font-bold'>{data.taskCount.completed}</h2>
        <h3 className='text-xl font-medium mt-2'>Completed Task</h3>
      </div>

      <div className='px-10 py-5 w-[25%] bg-blue-400 rounded-xl'>
        <h2 className='text-3xl font-bold'>{data.taskCount.active}</h2>
        <h3 className='text-xl font-medium mt-2'>Accepted Task</h3>
      </div>

      <div className='px-10 py-5 w-[25%] bg-orange-300 rounded-xl'>
        <h2 className='text-3xl font-bold'>{data.taskCount.failed}</h2>
        <h3 className='text-xl font-medium mt-2'>Failed Task</h3>
      </div>
    </div>
  )
}

export default Taskbox
