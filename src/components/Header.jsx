import React from 'react';

// 'children' is a special prop that lets us pass components inside other components
function Header({ children }) {
  return (
    <header>
      <div className="header-content">
        <h1>StrumSync 🎸</h1>
        <p style={{width:"800px"}}>The best way to practice ukulele chords, strumming patterns, and songs. Select a song below or add your own to get started!</p>
      </div>
      {/* The ThemeToggle button will be rendered here */}
      <div className="header-controls">{children}</div>
    </header>
  );
}

export default Header;