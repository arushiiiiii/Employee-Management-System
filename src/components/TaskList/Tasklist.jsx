import React from 'react'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'
import NewTask from './NewTask'

const Tasklist = ({data}) => {
  return (
    <div id='tasklist' className='h-[55%] overflow-x-auto flex items-center justify-start gap-5 w-full mt-20 flex-nowrap'>
        {data.tasks.map((elem, id) => {
            if (elem.active) {
                return <AcceptTask key={id} data={elem} />
            }
            if (elem.newTask) {
                return <NewTask key={id} data={elem} />
            }
            if (elem.completed) {
                return <CompleteTask key={id} data={elem} />
            }
            if (elem.failed) {
                return <FailedTask key={id} data={elem} />
            }
        })}
        
    </div>
  )
}

export default Tasklist
