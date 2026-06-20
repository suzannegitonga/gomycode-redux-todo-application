# Redux Todo App

A simple todo list application built with React, Vite, and Redux Toolkit.
This project demonstrates how to manage application state with Redux while providing a clean UI for creating, editing, completing, and filtering tasks.

## Features

- Add new tasks with a title
- Mark tasks as done or not done
- Edit task descriptions inline
- Filter tasks by:
  - All
  - Done
  - Not Done
- State managed using Redux Toolkit and React Redux
- Fast development with Vite

## Tech Stack

- React 19
- Vite
- Redux Toolkit
- React Redux
- ESLint

## Project Structure

- `src/main.jsx` — application entry point and Redux provider setup
- `src/App.jsx` — root component that renders the todo list
- `src/ListTask.jsx` — task list container, filter buttons, and layout
- `src/AddTask.jsx` — form to create new tasks
- `src/Task.jsx` — individual task item with toggle and edit support
- `src/store.js` — Redux store configuration
- `src/taskSlice.js` — Redux slice with task reducers and actions

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install dependencies

```bash
npm install
```

### Run the app locally

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`) to view the app.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Usage

1. Type a new task into the input field.
2. Press the **Add Task** button or press Enter.
3. Toggle the checkbox to mark a task as completed or not completed.
4. Click the edit icon to change a task description, then save.
5. Use the filter buttons to view all tasks, only completed tasks, or only remaining tasks.

## Redux State

The Redux slice in `src/taskSlice.js` keeps the following state:

- `tasks` — an array of task objects
- `filter` — current filter state (`all`, `done`, `notDone`)

Available actions:

- `addTask(description)` — add a task
- `editTask({ id, newDescription })` — update an existing task
- `toggleTask(id)` — toggle completion status
- `setFilter(filter)` — update the current filter

## Notes

This project is a lightweight demonstration of using Redux Toolkit with React for local state management in a small UI application. It is intentionally kept simple so the core patterns remain easy to follow.

## License

This repository is provided as-is for learning and demonstration purposes.
