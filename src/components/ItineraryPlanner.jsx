import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  DollarSign, 
  Sparkles, 
  TrendingDown, 
  Activity, 
  ShieldAlert,
  ChevronRight,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ItineraryPlanner() {
  const { activeTrip } = useTravel();
  const [selectedDay, setSelectedDay] = useState(1);
  const [optimizerMode, setOptimizerMode] = useState('Standard'); // 'Standard', 'Adventure', 'Relaxed'

  if (!activeTrip) return null;

  const activeDayItinerary = activeTrip.itinerary.find(day => day.day === selectedDay) || activeTrip.itinerary[0];

  // Adjust display text based on optimization modes
  const getOptimizedActivity = (act, index) => {
    let title = act.title;
    let description = act.description;
    let cost = act.cost;

    if (optimizerMode === 'Adventure') {
      if (index === 1) {
        title = 'Off-Grid Extreme Ascent';
        description = 'Navigate elevated ridge paths and rugged trails led by autonomous drone mapping. Spectacular, intense panorama views.';
        cost = Math.floor(act.cost * 1.3);
      }
      if (index === 2) {
        title = 'Quantum Speleology Exploration';
        description = 'Descend into illuminated tectonic cave caverns. Special cyber-helmets provided.';
        cost = Math.floor(act.cost * 1.5);
      }
    } else if (optimizerMode === 'Relaxed') {
      if (index === 1) {
        title = 'Therapeutic Sensory Baths';
        description = 'Soak in temperature-regulated geothermal pools surrounding high-oxygen forests. Sound healing synced in real time.';
        cost = Math.floor(act.cost * 1.2);
      }
      if (index === 2) {
        title = 'Aura-Hologram Botanical Sanctuary';
        description = 'Tranquil walk amidst bioluminescent engineered orchids and meditative water fountains.';
        cost = 0; // complimentary
      }
    }

    return { ...act, title, description, cost };
  };

  return (
    <div className="flex-1 min-h-screen p-8 bg-zinc-950 flex flex-col overflow-y-auto">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-8 mt-12">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI QUANTUM ITINERARY ENGINE MAPPING SUCCESSFULLY</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Holo-Voyage Timeline</h2>
          <p className="text-zinc-400 text-sm mt-0.5">Quantum optimized scheduling designed around your selected parameters.</p>
        </div>

        {/* Action Button HUD */}
        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span>SOLAR FREQ: MAPPED</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <span>TRANSIT: SYSTEM GREEN</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Itinerary Timeline View (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Days Node Navigation Selector */}
          <div className="flex items-center gap-2.5 bg-zinc-900/30 p-2 border border-zinc-800/80 rounded-2xl overflow-x-auto">
            {activeTrip.itinerary.map(day => (
              <button
                key={day.day}
                onClick={() => setSelectedDay(day.day)}
                className={`px-5 py-3 rounded-xl text-sm font-bold font-display tracking-wider flex items-center gap-2 transition-all duration-300
                  ${selectedDay === day.day
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/50 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                    : 'bg-zinc-900/25 border border-zinc-800/40 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                  }
                `}
              >
                <Calendar className="w-4 h-4" />
                <span>DAY 0{day.day}</span>
              </button>
            ))}
          </div>

          {/* Theme card of selected day */}
          <div className="p-5 rounded-2xl bg-zinc-900/35 border border-zinc-800/80 relative overflow-hidden flex items-center justify-between">
            <div>
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Sector Mission Directive</span>
              <h3 className="text-lg font-bold text-zinc-200 mt-1">{activeDayItinerary.theme}</h3>
            </div>
            <div className="text-[11px] font-mono text-cyan-400 bg-cyan-500/5 border border-cyan-500/20 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>AURA Mapped Directive</span>
            </div>
            <div className="absolute right-0 bottom-0 top-0 w-1 bg-gradient-to-b from-cyan-400 to-indigo-500" />
          </div>

          {/* Core Timeline Sequence */}
          <div className="relative border-l border-zinc-800/80 pl-8 ml-6 py-2 space-y-8">
            <AnimatePresence mode="wait">
              {activeDayItinerary.activities.map((act, index) => {
                const optimizedAct = getOptimizedActivity(act, index);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="relative cyber-card p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 border border-zinc-800/60"
                  >
                    {/* Glowing Node on Timeline vertical line */}
                    <div className="absolute -left-[41px] top-7 w-6 h-6 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 pulse-dot" />
                    </div>

                    {/* Timeline segment content */}
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {/* Time stamp */}
                        <span className="inline-flex items-center gap-1.5 text-xs text-cyan-400 font-mono font-bold bg-cyan-500/5 px-2.5 py-1 rounded-lg border border-cyan-500/20">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{optimizedAct.time}</span>
                        </span>
                        
                        {/* Category badge */}
                        <span className="text-[10px] text-zinc-400 font-mono border border-zinc-800 px-2 py-0.5 rounded uppercase tracking-wider bg-zinc-900/40">
                          {optimizedAct.type}
                        </span>

                        {/* Crowd Density meter */}
                        <span className="text-[10px] text-zinc-400 font-mono border border-zinc-800 px-2 py-0.5 rounded uppercase tracking-wider bg-zinc-900/40 flex items-center gap-1">
                          <TrendingDown className="w-3 h-3 text-cyan-400" />
                          <span>{optimizedAct.crowd}</span>
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-white tracking-wide">{optimizedAct.title}</h4>
                        <p className="text-xs text-zinc-400 leading-relaxed font-sans max-w-xl">{optimizedAct.description}</p>
                      </div>

                      {/* Location marker */}
                      <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium font-sans">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" />
                        <span>{optimizedAct.location}</span>
                        <span className="text-zinc-600">·</span>
                        <span className="text-zinc-500 font-mono">Best visiting: {optimizedAct.bestTime}</span>
                      </div>
                    </div>

                    {/* Activity Cost display */}
                    <div className="flex flex-row md:flex-col items-center justify-between md:justify-center border-t md:border-t-0 md:border-l border-zinc-800/80 pt-3.5 md:pt-0 md:pl-6 min-w-[110px] gap-1.5 self-stretch">
                      <span className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase">Est Cost</span>
                      <span className="text-base font-bold font-mono text-emerald-400 flex items-center">
                        <DollarSign className="w-4 h-4 -mr-0.5" />
                        <span>{optimizedAct.cost.toLocaleString()}</span>
                      </span>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

        {/* Right Column: AI Calibration Controls (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* AURA Smart Calibration Panel */}
          <div className="cyber-card p-6 rounded-2xl border-glow-cyan flex flex-col gap-5">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
              <h3 className="font-semibold text-white tracking-wide font-mono text-sm uppercase">AURA Calibration Engine</h3>
            </div>

            <div className="space-y-4">
              <div className="text-xs text-zinc-400 font-sans leading-relaxed">
                Re-orient itinerary focus dynamically. The AI engine recalculates estimated travel velocities, route constraints, and alternative coordinates instantly.
              </div>

              {/* Mode switch */}
              <div className="flex flex-col gap-2 pt-2">
                <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Routing Optimization Directive</label>
                
                {[
                  { id: 'Standard', title: 'Curated Pathing', desc: 'Optimal blend of sights, food, and sightseeing.' },
                  { id: 'Adventure', title: 'High-Altitude Trails', desc: 'Increases rugged exploration and high-adrenaline routes.' },
                  { id: 'Relaxed', title: 'Bioluminescent Zen', desc: 'Shifts scheduling towards sensory baths and gardens.' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setOptimizerMode(opt.id)}
                    className={`w-full text-left p-3.5 rounded-xl border flex flex-col gap-1 transition-all duration-200
                      ${optimizerMode === opt.id
                        ? 'bg-cyan-500/5 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                        : 'bg-zinc-900/35 border-zinc-800/80 hover:border-zinc-700'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold font-display ${optimizerMode === opt.id ? 'text-cyan-400' : 'text-zinc-300'}`}>
                        {opt.title}
                      </span>
                      {optimizerMode === opt.id && (
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 pulse-dot" />
                      )}
                    </div>
                    <span className="text-[10px] text-zinc-500 font-sans leading-tight">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats Panel */}
          <div className="p-5 rounded-2xl bg-zinc-900/25 border border-zinc-800/80 space-y-4">
            <div className="text-xs font-mono font-bold text-zinc-300 tracking-wider flex items-center gap-2 uppercase">
              <Filter className="w-4 h-4 text-indigo-400" />
              <span>Sector Analysis</span>
            </div>

            <div className="grid grid-cols-2 gap-3.5 font-mono">
              <div className="p-3 bg-zinc-950/50 border border-zinc-800/60 rounded-xl flex flex-col">
                <span className="text-[9px] text-zinc-500 uppercase">Trip Limit</span>
                <span className="text-sm font-bold text-white mt-1">₹{activeTrip.budgetLimit.toLocaleString()}</span>
              </div>
              <div className="p-3 bg-zinc-950/50 border border-zinc-800/60 rounded-xl flex flex-col">
                <span className="text-[9px] text-zinc-500 uppercase">Active Cost</span>
                <span className="text-sm font-bold text-emerald-400 mt-1">
                  ₹{activeDayItinerary.activities.reduce((acc, c) => acc + c.cost, 0).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Travel alert ticker snippet */}
            <div className="p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 text-glow-rose flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="text-[10px] text-rose-300/90 font-mono leading-relaxed">
                WARNING: High UV index forecasted at 01:00 PM. AI suggests packing mineral filters and hydrating capsules.
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
