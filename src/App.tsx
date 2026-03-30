import React from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Music as MusicIcon, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center p-4 md:p-8 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-pink/10 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center mb-12 z-10">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-neon-blue/20 rounded-lg neon-border">
            <Zap className="text-neon-blue" size={32} />
          </div>
          <h1 
            className="text-4xl md:text-6xl font-black tracking-tighter neon-text-blue italic uppercase font-digital glitch" 
            data-text="NEON ARCADE"
          >
            NEON <span className="text-neon-pink">ARCADE</span>
          </h1>
        </div>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-mono text-white/40">
          <div className="flex items-center gap-2">
            <Gamepad2 size={16} />
            <span>RETRO ENGINE v2.4</span>
          </div>
          <div className="flex items-center gap-2">
            <MusicIcon size={16} />
            <span>BIT-STREAM ACTIVE</span>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start z-10">
        
        {/* Left Sidebar - Info/Stats */}
        <div className="lg:col-span-3 space-y-6 order-2 lg:order-1">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 bg-black/40 rounded-2xl border border-white/5 backdrop-blur-md"
          >
            <h2 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Instructions</h2>
            <ul className="space-y-3 text-sm text-white/70 font-mono">
              <li className="flex items-start gap-2">
                <span className="text-neon-blue">01.</span>
                <span>Use arrow keys to navigate the snake.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon-blue">02.</span>
                <span>Collect neon orbs to grow and score.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon-blue">03.</span>
                <span>Don't hit yourself!</span>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 bg-black/40 rounded-2xl border border-white/5 backdrop-blur-md"
          >
            <h2 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">System Status</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-white/60">CPU LOAD</span>
                <div className="w-24 h-1 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: ["20%", "45%", "30%"] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="h-full bg-neon-green" 
                  />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-white/60">LATENCY</span>
                <span className="text-xs font-mono text-neon-blue">12ms</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Center - Snake Game */}
        <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <SnakeGame />
          </motion.div>
        </div>

        {/* Right Sidebar - Music Player */}
        <div className="lg:col-span-3 flex justify-center lg:justify-end order-3">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full"
          >
            <MusicPlayer />
          </motion.div>
        </div>

      </main>

      {/* Footer */}
      <footer className="mt-12 w-full max-w-6xl border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-white/20 text-[10px] font-mono uppercase tracking-widest z-10">
        <p>© 2026 NEON ARCADE SYSTEMS // ALL RIGHTS RESERVED</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-neon-blue transition-colors">Privacy Protocol</a>
          <a href="#" className="hover:text-neon-blue transition-colors">Terminal Access</a>
        </div>
      </footer>
    </div>
  );
}
