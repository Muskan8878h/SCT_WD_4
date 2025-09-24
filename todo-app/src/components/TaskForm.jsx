import React, { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title, date, time });
    setTitle("");
    setDate("");
    setTime("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Enter task" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
      />

      {/* Custom date input */}
      <input
        type="text"
        placeholder="Select Date"
        value={date}
        onFocus={(e) => e.target.type = "date"}
        onBlur={(e) => e.target.type = "text"}
        onChange={(e) => setDate(e.target.value)}
      />

      {/* Custom time input */}
      <input
        type="text"
        placeholder="Select Time"
        value={time}
        onFocus={(e) => e.target.type = "time"}
        onBlur={(e) => e.target.type = "text"}
        onChange={(e) => setTime(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}
