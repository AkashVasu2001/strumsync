// src/components/StrummingGuide.js
import React from 'react';

// A mapping of characters to Font Awesome icons for visual flair
const STRUM_ICONS = {
  'D': 'fa-solid fa-arrow-down',
  'U': 'fa-solid fa-arrow-up',
  '-': 'fa-solid fa-minus'
};

function StrummingGuide({ pattern, activeStrumIndex }) {
  // Cleans up the pattern string, e.g., "D-DU-UDU" -> ['D', 'D', 'U', 'U', 'D', 'U']
  const strums = pattern.replace(/-/g, '').split('');

  return (
    <div className="strumming-guide">
      {strums.map((strum, index) => (
        <div key={index} className={`strum-item ${index === activeStrumIndex ? 'active' : ''}`}>
          <i className={STRUM_ICONS[strum] || 'fa-solid fa-question'}></i>
          <span>{strum}</span>
        </div>
      ))}
    </div>
  );
}

export default StrummingGuide;