// src/components/ThemeToggle.js
import React from 'react';

function ThemeToggle({ theme, onToggle }) {
  return (
    <button onClick={onToggle} className="theme-toggle">
      {theme === 'dark' ? 'Light Mode ☀️' : 'Dark Mode 🌙'}
    </button>
  );
}

export default ThemeToggle;