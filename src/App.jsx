import React, { useState, useEffect, useRef } from 'react';
import ReactGA from 'react-ga4'; // <-- 1. IMPORT THE LIBRARY
import Header from './components/Header';
import Controls from './components/Controls';
import PracticeArea from './components/PracticeArea';
import ThemeToggle from './components/ThemeToggle';
import Modal from './components/Modal';
import SongEditor from './components/SongEditor';
import { songData } from './song-data';
import './App.css';

// -- 2. INITIALIZE GOOGLE ANALYTICS --
// Replace with the Measurement ID you just copied
const GA_MEASUREMENT_ID = "G-XXXXXXXXXX"; 
if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== "G-XXXXXXXXXX") {
  ReactGA.initialize(GA_MEASUREMENT_ID);
}

function App() {
  // ... (all your existing state variables)

  // -- 3. SEND THE INITIAL PAGEVIEW --
  // This effect runs only once when the app first loads
  useEffect(() => {
    if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== "G-2CGJJHQWVZ") {
      ReactGA.send({ hitType: "pageview", page: window.location.pathname, title: "StrumSync App" });
    }
  }, []);

  // ... (the rest of your App.jsx file is exactly the same)

  const [allSongs, setAllSongs] = useState(songData);
  const [selectedSongId, setSelectedSongId] = useState('riptide');
  const [isPlaying, setIsPlaying] = useState(false);
  const [tempo, setTempo] = useState(allSongs[selectedSongId].tempo);
  const [currentChordIndex, setCurrentChordIndex] = useState(0);
  const [theme, setTheme] = useState('dark');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [displayedChord, setDisplayedChord] = useState(allSongs[selectedSongId].sequence[0].chord);
  const [activeStrumIndex, setActiveStrumIndex] = useState(-1);
  const [activeStrumPattern, setActiveStrumPattern] = useState(allSongs[selectedSongId].strumPattern);
  const [isPracticeMode, setIsPracticeMode] = useState(false);

  const audioContextRef = useRef();
  const currentSong = allSongs[selectedSongId];

  useEffect(() => {
    setActiveStrumPattern(currentSong.strumPattern);
  }, [currentSong]);

  useEffect(() => {
    if (currentSong && currentSong.sequence[currentChordIndex]) {
      const newChord = currentSong.sequence[currentChordIndex].chord;
      if (newChord) setDisplayedChord(newChord);
    }
  }, [currentChordIndex, currentSong]);
  
  useEffect(() => {
    const savedSongs = localStorage.getItem('strumsync_custom_songs');
    if (savedSongs) setAllSongs(prevSongs => ({ ...prevSongs, ...JSON.parse(savedSongs) }));
    document.body.className = `${theme}-mode`;
  }, [theme]);

  useEffect(() => {
    if (isPlaying) {
      if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const audioCtx = audioContextRef.current;
      const strums = activeStrumPattern.replace(/-/g, '').split('');
      const ticksPerMeasure = 8;
      const eighthNoteDuration = 60 / tempo / 2;
      let tickCount = 0;
      const gameTick = () => {
        const tickInMeasure = tickCount % ticksPerMeasure;
        if (tickInMeasure < strums.length) {
          setActiveStrumIndex(tickInMeasure);
        } else {
          setActiveStrumIndex(-1);
        }
        if (tickInMeasure % 2 === 0) {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.frequency.value = (tickInMeasure === 0) ? 880 : 440;
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
          osc.start(audioCtx.currentTime);
          osc.stop(audioCtx.currentTime + 0.1);
        }
        if (tickInMeasure === ticksPerMeasure - 1) {
          setCurrentChordIndex(prev => (prev + 1) % currentSong.sequence.length);
        }
        tickCount++;
      };
      const interval = setInterval(gameTick, eighthNoteDuration * 1000);
      gameTick();
      return () => {
        clearInterval(interval);
        setActiveStrumIndex(-1);
      };
    }
  }, [isPlaying, tempo, currentSong, activeStrumPattern]);

  const handleScrubberChange = (newIndex) => {
    setIsPlaying(false);
    setCurrentChordIndex(newIndex);
  };
  const handleSaveSong = (songId, newSong) => {
    const savedSongsJSON = localStorage.getItem('strumsync_custom_songs');
    const customSongs = savedSongsJSON ? JSON.parse(savedSongsJSON) : {};
    const updatedCustomSongs = { ...customSongs, [songId]: newSong };
    localStorage.setItem('strumsync_custom_songs', JSON.stringify(updatedCustomSongs));
    setAllSongs(prevSongs => ({ ...prevSongs, ...updatedCustomSongs }));
    setSelectedSongId(songId);
    setIsModalOpen(false);
  };
  const handleSongChange = (newSongId) => {
    if (newSongId === 'add-new-song') {
      setIsModalOpen(true);
    } else {
      setIsPlaying(false);
      setSelectedSongId(newSongId);
      setTempo(allSongs[newSongId].tempo);
      setCurrentChordIndex(0);
      setDisplayedChord(allSongs[newSongId].sequence[0].chord || '');
    }
  };
  const handleStrumPatternChange = (newPattern) => {
    setActiveStrumPattern(newPattern);
  };
  const handleThemeToggle = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  const handlePlayToggle = () => { 
    if (!isPlaying) {
      setCurrentChordIndex(0); 
      setDisplayedChord(currentSong.sequence[0].chord || '');
      ReactGA.event({ category: 'Player', action: 'Clicked Play', label: currentSong.title });
    }
    setIsPlaying(!isPlaying); 
  };
  const handlePracticeModeToggle = () => {
    alert("Interactive Practice Mode is coming soon! For now, the microphone is disabled.");
  };
  
  return (
    <div className="app-container">
      <Header>
        <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
      </Header>
      <main>
        <Controls
          isPlaying={isPlaying}
          tempo={tempo}
          selectedSongId={selectedSongId}
          allSongs={allSongs}
          onTempoChange={setTempo}
          onSongChange={handleSongChange}
          onPlayToggle={handlePlayToggle}
          onScrubberChange={handleScrubberChange}
          currentChordIndex={currentChordIndex}
          sequenceLength={currentSong.sequence.length}
          isPracticeMode={isPracticeMode}
          onPracticeModeToggle={handlePracticeModeToggle}
        />
        <PracticeArea
          displayedChord={displayedChord}
          sequence={currentSong.sequence}
          currentChordIndex={currentChordIndex}
          strumPattern={activeStrumPattern}
          onStrumPatternChange={handleStrumPatternChange}
          activeStrumIndex={activeStrumIndex}
        />
      </main>
      <footer><p>Built with Gemini.</p></footer>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <SongEditor onSave={handleSaveSong} onClose={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
}
export default App;