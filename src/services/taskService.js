//this contains all the API Functions

import axios from 'axios';
const API = import.meta.env.VITE_API_URL

export const getAllTasks = () => axios.get(`${API}/tasks`)
export const getOneTask = (id) => axios.get(`${API}/tasks/${id}`)
export const createTask = (taskData)=> axios.post(`${API}/tasks`,taskData)
export const updateTask = (id,taskData)=> axios.put(`${API}/tasks/${id}`,taskData)
export const deleteTask = (id)=> axios.delete(`${API}/tasks/${id}`)