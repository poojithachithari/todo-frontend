import React, { useState } from 'react'
import {deleteTask , updateTask} from '../services/taskService'

const Checkbox = ({ checked, onClick, readOnly }) => (
    <div
        onClick={readOnly ? undefined : onClick}
        className={`w-8 h-11 lg:w-11 lg:h-11 border-3 border-black flex items-center justify-center select-none ${readOnly ? '' : 'cursor-pointer'}`}
    >
        {checked && <span className='font-black  text-[10px] md:text-xl leading-none'>✓</span>}
    </div>
)

const TaskItem = ({task, fetchTasks, index}) => {
    const [isEditing, setIsEditing] = useState(false)
    const [editName, setEditName] = useState(task.taskName)
    const [editDesc, setEditDesc] = useState(task.taskDesc)

    const handleDelete = async () => {
        await deleteTask(task._id)
        fetchTasks()
    }

    const handleSave = async () => {
        await updateTask(task._id, {taskName: editName, taskDesc: editDesc})
        setIsEditing(false)
        fetchTasks()
    }

    const handleCompleted = async () => {
        await updateTask(task._id, {isCompleted: !task.isCompleted})
        fetchTasks()
    }

  return (
    <>
    {isEditing ? (
        <tr>
            <td className=' border-l-3 border-t-3 border-b-3 border-black'>
                <div className='bg-black text-white font-black text-center w-8 h-10 md:w-30 md:h-10 flex items-center justify-center text-[10px] lg:text-lg'>{index}</div>
            </td>
            <td className=' border-t-3 border-b-3 border-black'>
                <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className=' bg-transparent uppercase font-bold tracking-wider w-full outline-none text-[10px] lg:text-sm '
                />
            </td>
            <td className=' border-r-3 border-t-3 border-b-3 border-black'>
                <input
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className='bg-transparent uppercase tracking-wider w-full outline-none text-[10px] lg:text-sm'
                />
            </td>
            <td className=' px-1 lg:px-6'>
                <Checkbox checked={!task.isCompleted} readOnly />
            </td>
            <td className=''>
                <Checkbox checked={task.isCompleted} onClick={handleCompleted} />
            </td>
            <td className=' lg:px-4 whitespace-nowrap'>
                <button onClick={handleSave} className=' mr-0.5 lg:mr-3 text-xl hover:text-green-600'><ion-icon name="bookmark-outline"></ion-icon></button>
                <button onClick={() => setIsEditing(false)} className='text-xl hover:text-red-600'><ion-icon name="close-circle-outline"></ion-icon></button>
            </td>
        </tr>
    ) : (
        <tr >
            <td className='  border-l-3 border-t-3 border-b-3 border-black'>
                <div className='bg-black text-white font-black text-center w-8 h-10 md:w-30 md:h-10 flex items-center justify-center text-[10px] lg:text-lg'>{index}</div>
            </td>
            <td className=' uppercase font-bold tracking-wider  border-t-3 border-b-3 border-black text-[10px] lg:text-sm'>{task.taskName}</td>
            <td className='  uppercase tracking-wider  border-r-3 border-t-3 border-b-3 border-black text-[10px] lg:text-sm '>{task.taskDesc}</td>
            <td className=' px-1 lg:px-6'>
                <Checkbox checked={!task.isCompleted} readOnly />
            </td>
            <td className=''>
                <Checkbox checked={task.isCompleted} onClick={handleCompleted} />
            </td>
            <td className=' lg:px-4 whitespace-nowrap'>
                <button onClick={handleDelete} className=' mr-0.5 lg:mr-3 text-xl hover:text-red-600'><ion-icon name="trash-outline"></ion-icon></button>
                <button onClick={() => setIsEditing(true)} className=' text-xl hover:text-blue-600'><ion-icon name="create-outline"></ion-icon></button>
            </td>
        </tr>
    )}
    </>
  )
}

export default TaskItem
