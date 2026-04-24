import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {
  const {userData, setUserData} = useContext(AuthContext)

  const[title, setTitle] = useState('')
  const[description, setDescription] = useState('')
  const[date, setDate] = useState('')
  const[assignTo, setAssignTo] = useState('')
  const[category, setCategory] = useState('')

  const [newTask, setNewTask] = useState({})


  const submitHandler = (e) => {
    e.preventDefault()

    // setNewTask({title, description, date, category, active:false, newTask:true, completed:false, failed:false})

    const task = {title, description, date, category, active:false, newTask:true, completed:false, failed:false}
    const data = [...userData]
    
    data.forEach(function(elem){
      if (assignTo == elem.firstName) {
        elem.tasks.push(task)
        elem.taskCount.newTask = elem.taskCount.newTask + 1
        elem.taskCount.active = elem.taskCount.active + 1
      }
    })
    setUserData(data)
    localStorage.setItem('employees', JSON.stringify(data))

    setDate('')
    setTitle('')
    setAssignTo('')
    setCategory('')
    setDescription('')
  }


  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} 
      className='mt-20  flex justify-center items-center' action="">

        <div className='w-[80%] bg-zinc-800 py-5 px-12 gap-[18%] rounded flex items-start justify-between'>
        <div className='w-[50%]'>
            <h3 className='text-base font-medium'>Task Title</h3>
            <input
            value={title} 
            onChange={(e)=>{
              setTitle(e.target.value)
            }}
             required className='w-full px-3 py-1 border-1 mt-1 border-gray-400 outline-none rounded mb-3' type="text" placeholder='Eg. Make a UI design' />
            
            <h3 className='text-base font-medium'>Date</h3>
            <input
            value={date} 
            onChange={(e)=>{
              setDate(e.target.value)
            }}
             required className='w-full px-3 py-1 border-1 mt-1 border-gray-400 outline-none rounded mb-3' type="date" name="" id="" />
            
            <h3 className='text-base font-medium'>Assign To</h3>
            <input
            value={assignTo} 
            onChange={(e)=>{
              setAssignTo(e.target.value)
            }}
             required className='w-full px-3 py-1 border-1 mt-1 border-gray-400 outline-none rounded mb-3' type="text" placeholder='employee name' />
            
            <h3 className='text-base font-medium'>Category</h3>
            <input
            value={category} 
            onChange={(e)=>{
              setCategory(e.target.value)
            }}
             required className='w-full px-3 py-1 border-1 mt-1 border-gray-400 outline-none rounded mb-3' type="text" placeholder='design, dev, etc'/>
        </div>
        <div>
            <h3 className='text-base font-medium'>Description</h3>
            <textarea
            value={description} 
            onChange={(e)=>{
              setDescription(e.target.value)
            }}
             required className='px-3 py-1 border-1 mt-1 border-gray-400 outline-none rounded mb-3' name="" id="" cols="45" rows="8"></textarea>
            <button className='mt-1 text-lg w-full rounded-full font-semibold px-3 py-1 bg-emerald-500 hover:bg-emerald-600'>Create Task</button> 
        </div>
        
        </div>    
      </form>
    </div>
  )
}

export default CreateTask
