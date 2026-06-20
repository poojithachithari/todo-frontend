//form to add the task
import React, { useState } from "react";
import { createTask } from "../services/taskService";

const TaskForm = ({ fetchTasks, isModalOpen, setIsModalOpen }) => {
  const [taskName, setTaskName] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [isCompleted,setIsCompleted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTask({ taskName: taskName, taskDesc: taskDesc , isCompleted: isCompleted });
    setTaskName("");
    setTaskDesc("");
    setIsCompleted(false)
    setIsModalOpen(false)
    fetchTasks();
  };
  return isModalOpen ? (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-[#f0ebe3]  p-3 w-125">
        <div className='border-2 border-dashed border-black p-5'>
        <h2 className="font-black text-2xl mb-6 tracking-wide">NEW TASK</h2>
        <form onSubmit={handleSubmit}>
          <p className="text-xs font-bold tracking-widest mb-1">TASK NAME</p>
          <input
            className="w-full bg-transparent border-b border-black outline-none mb-6 pb-1 text-sm"
            
            type="text"
            name="task"
            value={taskName}
            onChange={(e) => {
              setTaskName(e.target.value);
            }}
            placeholder="What needs to be done?"
          />
          <p className='text-xs font-bold tracking-widest mb-1'>ABOUT</p>
          <input
            className='w-full bg-transparent border-b border-black outline-none mb-6 pb-1 text-sm'
            type="text"
            name="desc"
            value={taskDesc}
            onChange={(e) => {
              setTaskDesc(e.target.value);
            }}
            placeholder="Add some details..."
          />
          <div className='flex items-center gap-2 mb-4'>
  <input 
    type="checkbox" 
    checked={isCompleted}
    onChange={(e) => setIsCompleted(e.target.checked)}
  />
  <p className='text-xs font-bold tracking-widest'>FINISHED</p>
</div>
          <div className='flex justify-end gap-4 mt-4'>
          <button type="submit" className='bg-black text-[#f0ebe3] text-sm font-bold px-4 py-2 tracking-widest'>
            Add Task
          </button>
          <button onClick={() => setIsModalOpen(false)} className='text-sm font-bold tracking-widest'>Cancel</button>
          </div>
        </form>
        </div>
      </div>
    </div>
  ) : null;
};

export default TaskForm;
