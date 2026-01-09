import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const addTask = () => {
    if (inputValue.trim() === '') return;
    const newTask = { id: Date.now(), text: inputValue, status: 'Pending' };
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const markComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: 'Completed' } : t));
  };

  return (
    <div className="container">
      <h1>Task Tracker</h1>
      <div className="input-group">
        <input 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter task..." 
        />
        <button onClick={addTask} className="add-btn">Add Task</button>
      </div>
      <ul>
        {tasks.map(task => (
          <li key={task.id} className="task-item">
            <span className={task.status === 'Completed' ? 'completed' : ''}>
              {task.text} ({task.status})
            </span>
            {task.status === 'Pending' && (
              <button onClick={() => markComplete(task.id)} className="done-btn">Done</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;