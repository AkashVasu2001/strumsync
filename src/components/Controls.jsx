// src/components/Controls.js
import React from 'react';

function Controls({ isPlaying, tempo, onTempoChange, onPlayToggle, allSongs, selectedSongId, onSongChange, onScrubberChange, currentChordIndex, sequenceLength, onPracticeModeToggle, isPracticeMode  }) {
  
  const handleSelectChange = (e) => onSongChange(e.target.value);
  const handleSliderChange = (e) => onScrubberChange(parseInt(e.target.value, 10));

  return (
    <>
      <div className="main-controls">
        <div className="song-selector">
          <label htmlFor="song-select">Choose a Song:</label>
          <select id="song-select" value={selectedSongId} onChange={handleSelectChange}>
            {Object.entries(allSongs).map(([id, song]) => (
              <option key={id} value={id}>{song.title} - {song.artist}</option>
            ))}
            <option value="add-new-song">-- Add a New Song --</option>
          </select>
        </div>
        <div className="tempo-control">
          <label htmlFor="tempo">Tempo:</label>
          <span id="tempo-display">{tempo}</span> BPM
          <input type="range" id="tempo-slider" min="60" max="180" value={tempo} onChange={(e) => onTempoChange(e.target.value)} />
        </div>
        <button id="start-stop-btn" onClick={onPlayToggle}>
          {isPlaying ? 'Stop' : 'Start'}
        </button>
        <div className="practice-mode-toggle">
          <label htmlFor="practice-mode">Practice Mode</label>
          <label className="switch">
            <input 
              type="checkbox" 
              id="practice-mode" 
              checked={isPracticeMode} 
              onChange={onPracticeModeToggle} 
            />
            <span className="slider round"></span>
          </label>
        </div>
      </div>
       
      <div className="scrubber-control">
        <input 
          type="range" 
          id="lyric-scrubber" 
          min="0" 
          max={sequenceLength - 1} 
          value={currentChordIndex} 
          onChange={handleSliderChange}
        />
      </div>
    </>
  );
}

export default Controls;