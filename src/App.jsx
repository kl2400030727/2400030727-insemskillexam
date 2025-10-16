import React, { useState, useEffect } from 'react';
import './App.css'

const App = () => {
  // Set initial theme based on localStorage or default to 'light'
  const savedTheme = localStorage.getItem('theme') || 'light';
  const [theme, setTheme] = useState(savedTheme);

  // Update the theme and save to localStorage
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  // Apply the theme to the body class
  useEffect(() => {
    document.body.className = theme; // Assuming your CSS handles the theme changes based on body class
  }, [theme]);

  return (
    <div>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
      </button>
    </div>
  );
};

export default App;