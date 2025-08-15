import React, { useEffect } from 'react';
import ChordDiagram from './ChordDiagram';
import StrummingGuide from './StrummingGuide';
import { chordDiagrams } from '../chord-diagrams';
import { strummingPatterns } from '../strumming-patterns';

// The fixed LINE_HEIGHT constant is no longer needed.

function PracticeArea({ 
  displayedChord, 
  sequence, 
  currentChordIndex, 
  strumPattern, 
  activeStrumIndex, 
  onStrumPatternChange 
}) {
  const diagramData = chordDiagrams[displayedChord];
  const currentPatternObject = strummingPatterns.find(p => p.pattern === strumPattern) || { pattern: strumPattern };

  // This effect finds the active line and tells it to scroll into view.
  useEffect(() => {
    const activeLineElement = document.getElementById(`lyric-line-${currentChordIndex}`);
    if (activeLineElement) {
      activeLineElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center', // This keeps the active line vertically centered
      });
    }
  }, [currentChordIndex]);

  return (
    <div className="practice-area">
      <div id="chord-display" className="display-box">
        {/* ... (This part is unchanged) ... */}
        <p className="label">{displayedChord || 'CHORD'}</p>
        <ChordDiagram chordData={diagramData} />
      </div>
      
      <div id="lyrics-display" className="display-box wide lyrics-viewport">
        {/* We no longer need the inner container or a ref */}
        {sequence.map((line, index) => {
          let lineClass = 'lyric-line';
          if (index === currentChordIndex) lineClass += ' active';

          return (
            // Each line now gets a unique ID for our scrolling logic
            <div key={index} id={`lyric-line-${index}`} className={lineClass}>
              <span className="lyric-chord">{line.chord}</span>
              <span className="lyric-text">{line.lyric}</span>
            </div>
          );
        })}
      </div>
      
      <div id="strum-pattern" className="display-box">
        {/* ... (This part is unchanged) ... */}
        <div className="strum-header">
          <p className="label">STRUM</p>
          <select 
            className="strum-select" 
            value={strumPattern} 
            onChange={e => onStrumPatternChange(e.target.value)}
          >
            {!strummingPatterns.some(p => p.pattern === currentPatternObject.pattern) && (
              <option value={currentPatternObject.pattern}>
                {currentPatternObject.pattern} (Song Default)
              </option>
            )}
            {strummingPatterns.map(p => (
              <option key={p.id} value={p.pattern}>{p.name}</option>
            ))}
          </select>
        </div>
        <StrummingGuide pattern={strumPattern} activeStrumIndex={activeStrumIndex} />
      </div>
    </div>
  );
}

export default PracticeArea;