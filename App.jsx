import React, { useState } from 'react';

function TodoList() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleAdd = () => {
    if (task.trim()) {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>My To-Do List</h2>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>{item}</li>  // Rendering dynamically using map()
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
