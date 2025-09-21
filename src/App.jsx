import React, { useState } from 'react';
import './App.css';

function App() {
  const [habits, setHabits] = useState([]);
  const [habitInput, setHabitInput] = useState('');

  // Add button click listener
  const handleAddClick = () => {
    if (habitInput.trim() !== '') {
      // Detect current date/time
      const currentDateTime = new Date().toLocaleString();
      
      const newHabit = {
        id: Date.now(),
        habit: habitInput.trim(),
        date: currentDateTime
      };
      
      // Add habit to table
      setHabits([...habits, newHabit]);
      setHabitInput(''); // This clears the users input
    }
  };

  // Listener to make the enter key work when putting in a habit
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddClick();
    }
  };

  // Input change listener
  const handleInputChange = (e) => {
    setHabitInput(e.target.value);
  };

  return (
    <div className="app">
      <h1>Habit Tracker</h1>
      
      {/* Input Section */}
      <div className="input-section"> {/*connects to CSS*/}
        <label>Habit:</label>
        <input
          type="text"
          value={habitInput}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Enter a new habit"
        />
        <button onClick={handleAddClick}>Add</button>
      </div>

      {/* Habit List Table */}
      <div className="table-section">
        <h2>Habit List</h2>
        
        {habits.length === 0 ? (
          <p className="no-habits">Please add a habit!</p>
        ) : ( //java short hand for if/else statements
          <table className="habit-table">
            <thead>
              <tr>
                <th>Habit</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {habits.map((habit) => (
                <tr key={habit.id}>
                  <td>{habit.habit}</td>
                  <td>{habit.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;