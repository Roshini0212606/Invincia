import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Compass, 
  TrendingUp,
  Cpu
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function LaunchPortal() {
  const { createNewTrip, memories } = useTravel();
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState('3');
  const [budget, setBudget] = useState('Moderate');
  const [style, setStyle] = useState('Cinematic / Adventure');
  const [interests, setInterests] = useState([]);
  const [hudCoords, setHudCoords] = useState({ x: 420, y: 198, lat: '35.6762° N', lng: '139.6503° E' });

  const interestOptions = ['Adventure', 'Food & Dining', 'Beaches', 'Nightlife', 'History & Culture', 'Nature & Trekking'];

  const toggleInterest = (interest) => {
    setInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!destination.trim()) return;
    createNewTrip({
      destination,
      days,
      budget,
      interests,
      style
    });
  };

  // Connect air-route node selectors
  const mapNodes = [
    { name: 'Tokyo', x: 740, y: 160, lat: '35.6762° N', lng: '139.6503° E' },
    { name: 'Goa', x: 610, y: 240, lat: '15.2993° N', lng: '74.1240° E' },
    { name: 'Santorini', x: 480, y: 180, lat: '36.3932° N', lng: '25.4615° E' },
    { name: 'Reykjavik', x: 380, y: 90, lat: '64.1466° N', lng: '21.9426° W' },
    { name: 'New York', x: 240, y: 160, lat: '40.7128° N', lng: '74.0060° W' }
  ];

  const handleNodeClick = (node) => {
    setDestination(node.name);
    setHudCoords({
      x: node.x,
      y: node.y,
      lat: node.lat,
      lng: node.lng
    });
  };

  return (
    <div className="flex-1 min-h-screen cyber-bg bg-grid-mesh p-8 flex flex-col items-center justify-center overflow-y-auto">
      {/* Top Welcome Title */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8 max-w-2xl mt-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4 tracking-wider">
          <Cpu className="w-3.5 h-3.5 animate-spin" />
          <span>SYS-SYNC ACTIVE // INVINCIA INTERACTIVE DEPLOYMENT</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-none mb-3">
          Deploy Your Next <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-rose-400 bg-clip-text text-transparent text-glow-indigo">Invincia</span>
        </h2>
        <p className="text-sm text-zinc-400 font-sans max-w-lg mx-auto">
          Synchronize spatial mapping engines with custom travel parameters, creating a cinematic travel timeline tailored around your personality.
        </p>
      </motion.div>

      {/* Main Split Grid: Interactive Map HUD & Plan Form */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Column: Interactive Flight Paths HUD */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-7 cyber-card p-6 rounded-2xl relative border-glow-indigo flex flex-col gap-4 overflow-hidden h-[460px] scanner-effect"
        >
          {/* Map Title Overlay */}
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3 z-10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 pulse-dot" />
              <h3 className="text-sm font-semibold tracking-wider font-mono text-zinc-300">FLIGHT-PATH HOLOGRAPH [GLOBAL]</h3>
            </div>
            <div className="text-[10px] text-zinc-500 font-mono">GRID: LOK-908</div>
          </div>

          {/* SVG Map Canvas */}
          <div className="flex-1 w-full bg-zinc-950/40 rounded-xl relative overflow-hidden border border-zinc-800/50">
            
            {/* HUD Coords box overlay */}
            <div className="absolute bottom-4 left-4 p-3 rounded bg-zinc-950/80 border border-cyan-500/20 font-mono text-[10px] text-cyan-400/90 leading-relaxed z-10">
              <div className="font-bold text-white mb-0.5 uppercase tracking-wide">VECTOR HUD ACTIVE</div>
              <div>X-COORD: {hudCoords.x} // Y-COORD: {hudCoords.y}</div>
              <div>LATITUDE: {hudCoords.lat}</div>
              <div>LONGITUDE: {hudCoords.lng}</div>
              <div>BEACON STATE: <span className="text-emerald-400">SYNCED</span></div>
            </div>

            <svg viewBox="0 0 1000 400" className="w-full h-full text-zinc-700/35">
              {/* Grid meshes in background */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.015)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Animated flight connection paths (bezier curves) */}
              <path 
                d="M 240 160 Q 310 110 380 90" 
                fill="none" 
                stroke="rgba(6, 182, 212, 0.45)" 
                strokeWidth="1.5" 
                strokeDasharray="5,5" 
                className="animate-[dash_20s_linear_infinite]"
              />
              <path 
                d="M 380 90 Q 430 135 480 180" 
                fill="none" 
                stroke="rgba(99, 102, 241, 0.45)" 
                strokeWidth="1.5" 
                strokeDasharray="5,5" 
              />
              <path 
                d="M 480 180 Q 545 210 610 240" 
                fill="none" 
                stroke="rgba(244, 63, 94, 0.45)" 
                strokeWidth="1.5" 
                strokeDasharray="5,5" 
              />
              <path 
                d="M 610 240 Q 675 200 740 160" 
                fill="none" 
                stroke="rgba(6, 182, 212, 0.45)" 
                strokeWidth="1.5" 
                strokeDasharray="5,5" 
              />
              
              {/* Flight path curve back across Atlantic */}
              <path 
                d="M 740 160 Q 490 60 240 160" 
                fill="none" 
                stroke="rgba(99, 102, 241, 0.2)" 
                strokeWidth="1" 
                strokeDasharray="8,8" 
              />

              {/* Draw geographic reference lines */}
              <line x1="0" y1="200" x2="1000" y2="200" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3,3" />

              {/* Map Nodes (Cities) */}
              {mapNodes.map((node) => {
                const isSelected = destination === node.name;
                return (
                  <g 
                    key={node.name} 
                    onClick={() => handleNodeClick(node)}
                    className="cursor-pointer group"
                  >
                    {/* Outer glowing pulsing ring */}
                    <circle 
                      cx={node.x} 
                      cy={node.y} 
                      r={isSelected ? 14 : 7} 
                      className={`fill-none stroke-2 transition-all duration-300
                        ${isSelected 
                          ? 'stroke-cyan-400' 
                          : 'stroke-zinc-600/40 group-hover:stroke-cyan-500/60'
                        }
                      `}
                      style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                    />
                    
                    {/* Inner solid node dot */}
                    <circle 
                      cx={node.x} 
                      cy={node.y} 
                      r="4.5" 
                      className={`transition-all duration-300
                        ${isSelected 
                          ? 'fill-cyan-400 animate-pulse' 
                          : 'fill-zinc-500 group-hover:fill-cyan-400'
                        }
                      `}
                    />
                    
                    {/* Glowing label */}
                    <text 
                      x={node.x} 
                      y={node.y - 14} 
                      textAnchor="middle" 
                      className={`font-mono text-[10px] font-bold tracking-widest transition-all duration-200 uppercase
                        ${isSelected 
                          ? 'fill-cyan-400 text-glow-cyan' 
                          : 'fill-zinc-500 group-hover:fill-zinc-300'
                        }
                      `}
                    >
                      {node.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="text-[11px] font-mono text-zinc-500 flex items-center justify-between z-10 px-1">
            <span>TAP GLOBAL NODES TO SELECT FLIGHT DESTINATION QUICKLY</span>
            <span>HUD LATENCY: 2ms</span>
          </div>
        </motion.div>

        {/* Right Column: Planner Form (The Console) */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 cyber-card p-7 rounded-2xl border-glow-cyan"
        >
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-3.5 mb-5">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-white tracking-wide uppercase font-mono text-sm">INVINCIA DEPLOYMENT BOARD</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Destination */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">Destination Coordinate</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="text" 
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Tokyo, Goa, Paris, Goa..." 
                  required
                  className="w-full py-3.5 pl-10 pr-4 rounded-xl text-sm glass-input font-medium"
                />
              </div>
            </div>

            {/* Days and Budget side by side */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">Mission Duration</label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <select 
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    className="w-full py-3.5 pl-10 pr-4 rounded-xl text-sm glass-input font-medium appearance-none cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 7, 10].map(d => (
                      <option key={d} value={d} className="bg-zinc-950 text-white">{d} Days</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">Aether Budget</label>
                <div className="relative">
                  <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <select 
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full py-3.5 pl-10 pr-4 rounded-xl text-sm glass-input font-medium appearance-none cursor-pointer"
                  >
                    {['Budget', 'Moderate', 'Premium'].map(b => (
                      <option key={b} value={b} className="bg-zinc-950 text-white">{b} Level</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Travel Style */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">Travel Vector Style</label>
              <div className="relative">
                <Compass className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <select 
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full py-3.5 pl-10 pr-4 rounded-xl text-sm glass-input font-medium appearance-none cursor-pointer"
                >
                  <option value="Cinematic / Adventure" className="bg-zinc-950 text-white">Cinematic / Adventure</option>
                  <option value="Luxury / Relaxed" className="bg-zinc-950 text-white">Luxury / Relaxed</option>
                  <option value="Slow / Cultural" className="bg-zinc-950 text-white">Slow / Cultural Discovery</option>
                  <option value="High-Speed Cyberpunk" className="bg-zinc-950 text-white">High-Speed Digital Nomad</option>
                </select>
              </div>
            </div>

            {/* Travel Interests (Multi-select) */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">Interest Mapping</label>
              <div className="flex flex-wrap gap-2 pt-1.5">
                {interestOptions.map(opt => {
                  const isSelected = interests.includes(opt);
                  return (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => toggleInterest(opt)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200
                        ${isSelected
                          ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)]'
                          : 'bg-zinc-900/35 border-zinc-800/80 text-zinc-400 hover:text-zinc-300 hover:border-zinc-700'
                        }
                      `}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Launch Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-4 mt-4 rounded-xl font-bold font-display text-sm tracking-widest text-black bg-gradient-to-r from-cyan-400 via-indigo-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 transition-all duration-300 flex items-center justify-center gap-2 relative shadow-[0_0_30px_rgba(6,182,212,0.2)]"
            >
              <Sparkles className="w-4 h-4 text-black animate-spin" />
              <span>DEPLOY QUANTUM INVINCIA</span>
            </motion.button>

          </form>
        </motion.div>
      </div>
    </div>
  );
}
