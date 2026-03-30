import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "AI Synth",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "var(--color-neon-blue)"
  },
  {
    id: 2,
    title: "Cyber Pulse",
    artist: "Digital Mind",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "var(--color-neon-pink)"
  },
  {
    id: 3,
    title: "Midnight Grid",
    artist: "Neural Wave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "var(--color-neon-green)"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full max-w-md p-6 bg-black/40 rounded-2xl neon-border backdrop-blur-sm">
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex items-center gap-4 mb-6">
        <motion.div 
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="w-16 h-16 rounded-full flex items-center justify-center bg-gray-800 border-2"
          style={{ borderColor: currentTrack.color }}
        >
          <Music size={32} style={{ color: currentTrack.color }} />
        </motion.div>
        <div>
          <h3 className="text-xl font-black neon-text-blue truncate w-48 font-digital italic tracking-tight">{currentTrack.title}</h3>
          <p className="text-white/60 text-xs font-mono uppercase tracking-widest">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-800 rounded-full mb-6 overflow-hidden">
        <motion.div 
          className="h-full bg-neon-blue"
          style={{ width: `${progress}%`, backgroundColor: currentTrack.color }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button onClick={handlePrev} className="text-white/80 hover:text-neon-blue transition-colors">
          <SkipBack size={24} fill="currentColor" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-16 h-16 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-all border border-white/10 neon-glow-blue"
        >
          {isPlaying ? (
            <Pause size={32} className="text-neon-pink" fill="currentColor" />
          ) : (
            <Play size={32} className="text-neon-green ml-1" fill="currentColor" />
          )}
        </button>

        <button onClick={handleNext} className="text-white/80 hover:text-neon-blue transition-colors">
          <SkipForward size={24} fill="currentColor" />
        </button>
      </div>

      <div className="mt-6 flex items-center gap-2 text-white/40 text-xs font-mono">
        <Volume2 size={14} />
        <span>AUTO-PLAY ENABLED</span>
      </div>
    </div>
  );
}
