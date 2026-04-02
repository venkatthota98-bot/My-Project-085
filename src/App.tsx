import React, { useState } from 'react';
import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { Terminal } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-[#0ff] font-sans overflow-hidden flex flex-col relative">
      <div className="static-noise"></div>
      <div className="scanlines"></div>

      {/* Header */}
      <header className="w-full p-6 flex items-center justify-between z-10 relative border-b-4 border-[#f0f]">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-black border-2 border-[#0ff] flex items-center justify-center shadow-[4px_4px_0_#f0f]">
            <Terminal className="text-[#0ff] w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase glitch-text" data-text="SYS.CORE // NEON_BEATS.EXE">
            SYS.CORE // NEON_BEATS.EXE
          </h1>
        </div>
        
        <div className="bg-black border-2 border-[#0ff] px-8 py-2 shadow-[4px_4px_0_#f0f] flex items-center screen-tear">
          <span className="text-[#f0f] uppercase text-2xl font-bold tracking-widest mr-4">DATA_PKTS:</span>
          <div className="glitch-text text-5xl font-bold tracking-wider" data-text={score.toString().padStart(4, '0')}>
            {score.toString().padStart(4, '0')}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 p-6 z-10 relative w-full max-w-7xl mx-auto">
        
        {/* Game Container */}
        <div className="w-full flex-1 flex items-center justify-center">
          <div className="w-full max-w-[500px] flex flex-col items-center">
            <SnakeGame onScoreChange={setScore} />
          </div>
        </div>

        {/* Music Player Container */}
        <div className="w-full lg:w-[400px] flex-shrink-0 flex flex-col justify-center">
          <div className="mb-8 hidden lg:block border-l-4 border-[#f0f] pl-6">
            <h2 className="text-5xl font-black uppercase tracking-tighter text-[#0ff] glitch-text" data-text="AUDIO_STREAM_ACTIVE">
              AUDIO_STREAM_ACTIVE
            </h2>
            <p className="text-[#f0f] mt-4 text-2xl max-w-xs uppercase tracking-widest leading-relaxed">
              &gt; DECRYPTING SYNTHWAVE PROTOCOLS...<br/>
              &gt; AWAITING USER INPUT...
            </p>
          </div>
          <MusicPlayer />
        </div>

      </main>
    </div>
  );
}
