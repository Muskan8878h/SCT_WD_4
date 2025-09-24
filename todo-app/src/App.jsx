import React, { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  const [tasks, setTasks] = useState([]);

  function handleAdd(task) {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }]);
  }

  function handleToggle(id) {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleEdit(id, updatedTask) {
    setTasks(
      tasks.map(task => (task.id === id ? { ...task, ...updatedTask } : task))
    );
  }

  function handleDelete(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  // Calculate progress
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="app">
      <h1>My To-Do List</h1>
      <TaskForm onAdd={handleAdd} />
      
      {/* Progress Bar */}
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        <span>{progress}% Completed</span>
      </div>

      <TaskList
        tasks={tasks}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
