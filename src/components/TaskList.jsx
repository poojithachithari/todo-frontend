// Listing all the tasks in the task List received from App.jsx as a prop

import React from "react";
import TaskItem from "./TaskItem";
import icon from "../assets/Icon.png";
const TaskList = ({ tasks, fetchTasks }) => {
  return (
    <div className="p-6 flex gap-5 md:gap-10 lg:gap-40 items-start ">
      
      <div className= 'w-full'>
        <div className="flex justify-between items-center p-4 mb-4 bg-white/40 mr-0 lg:mr-16">
          <div>
            <h2 className="font-black text-sm md:text-2xl tracking-wide">MY TASKBOARD</h2>
            <p className="text-xs md:text-sm text-gray-400 mt-1">
              High-contrast organizational environment for power users.
            </p>
          </div>
          <div className="text-gray-200 "><img src={icon} className=' w-12 md:w-16 h-12 md:h-16 opacity-20' alt="receipt"/></div>
        </div>
        <div className="">
        <table className="mx-auto border-separate [border-spacing:0_6px] w-full ml-0 md:ml-8 ">
          <thead>
            <tr>
              <th className="text-left px-2 lg:px-12 text-[10px] lg:text-xl">S.NO</th>
              <th className="text-left lg:px-4 text-[10px] lg:text-xl ">WHAT</th>
              <th className="text-left  text-[10px] lg:text-xl ">ABOUT</th>
              <th className="text-left  lg:px-4 text-[10px] lg:text-xl">PROGRESS</th>
              <th className="text-left text-[10px] lg:text-xl">DONE</th>
              <th className="text-left text-[10px] lg:text-xl">ACTIONS</th>
            </tr>
          </thead>
          <tbody >
            {tasks.map((task, index) => (
              <TaskItem
                key={task._id}
                task={task}
                index={index + 1}
                fetchTasks={fetchTasks}
              />
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
};

export default TaskList;
