# To-Do List App — Frontend

A React frontend with an old paper aesthetic UI that connects 
to a Node.js/Express backend to manage tasks.

## Tech Stack
- React (Vite)
- Tailwind CSS
- Axios

## Components
- **TaskList** — displays all tasks from the database in a table
- **TaskItem** — displays each task row with name, description, 
  progress & done checkboxes, and edit/delete actions
- **TaskForm** — modal form that pops up to add a new task

## Features
- View all tasks in a taskboard table
- Add new tasks via modal form
- Edit task name and description inline
- Progress and Done checkboxes work together — 
  if Done is checked, Progress unchecks automatically
- Delete tasks

## Environment Variables
Create a `.env` file in the root folder:
VITE_API_URL=your_render_backend_url/api

## Setup
1. npm install
2. Add your VITE_API_URL to .env
3. npm run dev

## Challenges
I mostly felt difficulty in styling the page according to the design in mind 
and make it responsive completely using Tailwind CSS.
