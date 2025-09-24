import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) return <p>No tasks yet. Add some!</p>;

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onToggle={onToggle} 
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
