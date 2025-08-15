// src/components/SongEditor.js
import React, { useState } from 'react';
import { parseChordPro } from '../utils/chordproParser';

function SongEditor({ onSave, onClose }) {
  const [text, setText] = useState('');

  const handleSave = () => {
    const newSong = parseChordPro(text);
    // Generate a unique ID for the song
    const songId = newSong.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();
    onSave(songId, newSong);
    onClose();
  };

  const placeholderText = `{title: Your Song Title}\n{artist: Artist Name}\n\nThis is a [C]lyric with a chord.\nThis line has [G]two chords, and then a [Am]third.`;

  return (
    <div className="song-editor">
      <h2>Add a New Song</h2>
      <p>Paste your song below in ChordPro format. Chords should be in [brackets].</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholderText}
        rows="15"
      ></textarea>
      <div className="song-editor-actions">
        <button onClick={handleSave}>Save Song</button>
        <button onClick={onClose} className="cancel">Cancel</button>
      </div>
    </div>
  );
}

export default SongEditor;