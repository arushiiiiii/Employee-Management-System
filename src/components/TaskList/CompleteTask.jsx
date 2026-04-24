import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='h-full flex-shrink-0 w-[300px] bg-orange-300 rounded-xl p-5'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-zinc-900 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.date}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
            <p className='text-sm mt-5'>{data.description}</p>

            <div className='flex justify-center mt-15'>
                <button className='bg-blue-500 py-1 px-2 w-full text-sm rounded'>Completed</button>
            </div>
        </div>
  )
}

export default CompleteTask
