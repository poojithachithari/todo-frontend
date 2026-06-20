import React from 'react'
import { useState , useEffect } from 'react'
import {getAllTasks} from './services/taskService'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

const App = () => {
  const [tasks, setTasks] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const fetchTasks = async()=>{
      const response = await getAllTasks()
      setTasks(response.data)
    }
  useEffect(()=>{
    
    fetchTasks()
  },[])
  console.log(tasks)
  
  return (
    <div className='bg-[#f0ebe3] min-h-screen'>
      <div className='border-2 border-dashed border-black mx-4 mt-6 min-h-screen md:min-h-[calc(100vh-3rem)]'>
      <header className='flex justify-between items-start'>
        <h1 className='bg-black text-[#f0ebe3] font-black  py-5  header text-3xl md:text-5xl lg:text-6xl px-5 md:px-10 lg:px-20'>TO-DO <br/>LIST</h1>
        <button onClick={()=>setIsModalOpen(true)} className='bg-black text-[#f0ebe3] font-black text-sm p-2 mt-4 mr-4 tracking-widest' >New Task</button>
      </header>
      <div >
           <TaskList tasks={tasks} fetchTasks={fetchTasks}/>
      </div>

      </div>
      
      <TaskForm fetchTasks={fetchTasks} isModalOpen ={isModalOpen} setIsModalOpen={setIsModalOpen}/>
      
      
    </div>
  )
}

export default App
