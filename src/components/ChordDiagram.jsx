// src/components/ChordDiagram.js
import React from 'react';

const FRET_COUNT = 5;
const STRING_COUNT = 4;
const FRET_HEIGHT = 40;
const STRING_WIDTH = 30;
const DOT_RADIUS = 8;

function ChordDiagram({ chordData }) {
  if (!chordData) return <div className="chord-diagram-placeholder"></div>;

  const width = STRING_WIDTH * (STRING_COUNT + 1);
  const height = FRET_HEIGHT * FRET_COUNT;

  return (
    <svg className="chord-diagram" viewBox={`0 0 ${width} ${height}`}>
      {/* Frets */}
      {[...Array(FRET_COUNT + 1)].map((_, i) => (
        <line
          key={`fret-${i}`}
          x1={STRING_WIDTH} y1={i * FRET_HEIGHT + FRET_HEIGHT / 2}
          x2={width - STRING_WIDTH} y2={i * FRET_HEIGHT + FRET_HEIGHT / 2}
          stroke="#999" strokeWidth={i === 0 ? 6 : 2}
        />
      ))}

      {/* Strings */}
      {[...Array(STRING_COUNT)].map((_, i) => (
        <line
          key={`string-${i}`}
          x1={width - STRING_WIDTH * (i + 1)} y1={FRET_HEIGHT / 2}
          x2={width - STRING_WIDTH * (i + 1)} y2={height - FRET_HEIGHT / 2}
          stroke="#ccc" strokeWidth="2"
        />
      ))}

      {/* Fingering Dots */}
      {chordData.fingerings.map(([string, fret, finger], i) => (
        <g key={`dot-${i}`}>
          <circle
            cx={width - STRING_WIDTH * string}
            cy={fret * FRET_HEIGHT}
            r={DOT_RADIUS}
            fill="#e94560"
          />
        </g>
      ))}
    </svg>
  );
}

export default ChordDiagram;