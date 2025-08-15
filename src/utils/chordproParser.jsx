// src/utils/chordproParser.js
export const parseChordPro = (chordProText) => {
  const song = {
    title: "Untitled",
    artist: "Unknown",
    tempo: 120,
    strumPattern: "D-DU-UDU",
    sequence: [],
  };

  const lines = chordProText.split('\n');
  const chordRegex = /\[([^\]]+)\]/g;

  lines.forEach(line => {
    // Look for metadata like {title: Song Title}
    const metaMatch = line.match(/\{([^:]+):\s*([^}]+)\}/);
    if (metaMatch) {
      const key = metaMatch[1].trim().toLowerCase();
      const value = metaMatch[2].trim();
      if (key === 'title') song.title = value;
      if (key === 'artist') song.artist = value;
      if (key === 'tempo') song.tempo = parseInt(value, 10);
      return; // Skip to the next line
    }
    
    if (line.trim() === '') return; // Skip empty lines

    let lastIndex = 0;
    let parts = [];
    let match;

    // First, segment the line into an array of lyric and chord parts
    while ((match = chordRegex.exec(line)) !== null) {
      // Add the lyric text before this chord
      if (match.index > lastIndex) {
        parts.push({ type: 'lyric', value: line.substring(lastIndex, match.index) });
      }
      // Add the chord itself
      parts.push({ type: 'chord', value: match[1] });
      lastIndex = match.index + match[0].length;
    }

    // Add any remaining lyric text after the final chord
    if (lastIndex < line.length) {
      parts.push({ type: 'lyric', value: line.substring(lastIndex) });
    }

    // Now, intelligently combine the parts into our sequence
    let currentChord = '';
    parts.forEach(part => {
      if (part.type === 'chord') {
        currentChord = part.value;
      } else if (part.type === 'lyric') {
        if (part.value.trim() !== '') {
          song.sequence.push({ chord: currentChord, lyric: part.value.trim() });
        }
        // A chord is only "used" once, for the lyric that immediately follows it
        currentChord = ''; 
      }
    });
  });

  return song;
};