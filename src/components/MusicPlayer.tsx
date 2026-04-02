import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, TerminalSquare } from 'lucide-react';

const TRACKS = [
  { id: 1, title: "DATA_CORRUPTION_01", artist: "UNKNOWN_ENTITY", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "MEMORY_LEAK_02", artist: "UNKNOWN_ENTITY", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "BUFFER_OVERFLOW_03", artist: "UNKNOWN_ENTITY", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Playback failed", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextTrack = () => { setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length); setIsPlaying(true); };
  const prevTrack = () => { setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length); setIsPlaying(true); };
  const handleEnded = () => nextTrack();

  return (
    <div className="bg-black border-4 border-[#0ff] p-6 shadow-[8px_8px_0_#f0f] w-full max-w-md mx-auto flex flex-col gap-6 screen-tear">
      <audio ref={audioRef} src={currentTrack.url} onEnded={handleEnded} />
      
      <div className="flex items-center gap-4 border-b-4 border-[#f0f] pb-6">
        <div className="w-20 h-20 bg-black border-4 border-[#f0f] flex items-center justify-center flex-shrink-0">
          <TerminalSquare className="text-[#f0f] w-10 h-10 animate-pulse" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[#0ff] font-bold truncate text-3xl tracking-wide uppercase">{currentTrack.title}</h3>
          <p className="text-[#f0f] text-xl truncate uppercase">&gt; {currentTrack.artist}</p>
        </div>
        
        {/* Visualizer bars */}
        <div className="flex items-end gap-2 h-16 flex-shrink-0">
          {[1, 2, 3, 4].map((bar) => (
            <div 
              key={bar} 
              className={`w-4 bg-[#0ff] ${isPlaying ? 'animate-pulse' : ''}`}
              style={{ 
                height: isPlaying ? `${Math.random() * 80 + 20}%` : '20%',
                animationDuration: `${0.1 + Math.random() * 0.2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-4">
          <button onClick={prevTrack} className="text-[#0ff] hover:text-[#f0f] hover:bg-[#0ff] border-4 border-transparent hover:border-[#f0f] p-2 transition-none">
            <SkipBack className="w-10 h-10" />
          </button>
          <button onClick={togglePlay} className="w-20 h-20 bg-black border-4 border-[#0ff] text-[#0ff] flex items-center justify-center hover:bg-[#f0f] hover:text-black hover:border-[#0ff] shadow-[4px_4px_0_#f0f] hover:shadow-none transition-none">
            {isPlaying ? <Pause className="w-10 h-10" /> : <Play className="w-10 h-10 ml-2" />}
          </button>
          <button onClick={nextTrack} className="text-[#0ff] hover:text-[#f0f] hover:bg-[#0ff] border-4 border-transparent hover:border-[#f0f] p-2 transition-none">
            <SkipForward className="w-10 h-10" />
          </button>
        </div>

        <div className="flex items-center gap-3 border-4 border-[#0ff] p-3 shadow-[4px_4px_0_#f0f]">
          <button onClick={() => setIsMuted(!isMuted)} className="text-[#f0f] hover:text-[#0ff] transition-none">
            {isMuted || volume === 0 ? <VolumeX className="w-8 h-8" /> : <Volume2 className="w-8 h-8" />}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-24 accent-[#f0f] h-3 bg-black border-2 border-[#0ff] appearance-none cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
