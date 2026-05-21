import React from 'react';
import { useTravel } from '../context/TravelContext';
import { 
  Sun, 
  Wind, 
  Droplets, 
  TrendingUp, 
  Clock, 
  ShieldAlert, 
  ShieldCheck,
  Compass,
  Activity,
  ArrowUpRight
} from 'lucide-react';

export default function RealTimeInsights() {
  const { activeTrip } = useTravel();

  if (!activeTrip) return null;

  // Render mock alerts nicely
  const alerts = activeTrip.insights.alerts;

  return (
    <div className="flex-1 min-h-screen p-8 bg-zinc-950 flex flex-col overflow-y-auto">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-8 mt-12">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
            <Activity className="w-3.5 h-3.5" />
            <span>SPACE-TIME ENVIRONMENTAL FEED SYNCHRONIZED</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Real-Time Insights Feed</h2>
          <p className="text-zinc-400 text-sm mt-0.5">Live atmospheric sync, local crowd levels, and spatial security beacons.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Column: Atmospheric Matrix (Weather) & Shuttle (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Weather HUD */}
          <div className="cyber-card p-6 rounded-2xl border-glow-cyan flex flex-col gap-6 relative overflow-hidden scanner-effect">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
              <div className="flex items-center gap-2">
                <Sun className="w-4.5 h-4.5 text-cyan-400 animate-spin-slow" />
                <h3 className="font-semibold text-white tracking-wide font-mono text-sm uppercase">Atmospheric Matrix</h3>
              </div>
              <span className="text-[10px] text-zinc-500 font-mono">SECTOR SATELLITE SYSTEM ACTIVE</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className="text-5xl font-extrabold text-white font-mono tracking-tighter text-glow-cyan">
                  {activeTrip.weather.temp}
                </div>
                <div className="space-y-1">
                  <span className="text-sm font-bold text-white block">{activeTrip.weather.status}</span>
                  <span className="text-[10px] text-zinc-500 font-mono uppercase block">Sync Node: 902A</span>
                </div>
              </div>
              
              <div className="text-right font-mono text-[10px] text-cyan-400 leading-relaxed border-l border-zinc-800/60 pl-5">
                <div>BAROMETRIC: 1012 hPa</div>
                <div>VISIBILITY: UNLIMITED</div>
                <div>SOLAR INDEX: Moderate</div>
              </div>
            </div>

            {/* Weather detail grid parameters */}
            <div className="grid grid-cols-3 gap-4 font-mono text-[10px] pt-2 border-t border-zinc-800/60">
              <div className="p-3 bg-zinc-950/60 border border-zinc-800/60 rounded-xl flex items-center gap-3">
                <Wind className="w-4 h-4 text-zinc-400" />
                <div>
                  <span className="text-zinc-500 uppercase block">Winds</span>
                  <span className="font-bold text-zinc-200 mt-0.5 block">{activeTrip.weather.wind}</span>
                </div>
              </div>

              <div className="p-3 bg-zinc-950/60 border border-zinc-800/60 rounded-xl flex items-center gap-3">
                <Droplets className="w-4 h-4 text-zinc-400" />
                <div>
                  <span className="text-zinc-500 uppercase block">Humidity</span>
                  <span className="font-bold text-zinc-200 mt-0.5 block">{activeTrip.weather.humidity}</span>
                </div>
              </div>

              <div className="p-3 bg-zinc-950/60 border border-zinc-800/60 rounded-xl flex items-center gap-3">
                <Sun className="w-4 h-4 text-zinc-400" />
                <div>
                  <span className="text-zinc-500 uppercase block">UV Index</span>
                  <span className="font-bold text-zinc-200 mt-0.5 block">Level 3</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shuttle and transit scheduler HUD */}
          <div className="p-6 rounded-2xl bg-zinc-900/25 border border-zinc-800/80 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white tracking-wide font-mono text-xs uppercase">Bullet-Transit Scheduler</h3>
              <span className="text-[10px] text-zinc-500 font-mono">AUTOMATED SYNCED PATHWAYS</span>
            </div>

            <div className="space-y-3 font-mono text-[10px]">
              {[
                { line: 'LINE-3 POD ALPHA', destination: 'Central Art Plaza', eta: '4 min', status: 'ON TIME', color: 'text-emerald-400' },
                { line: 'LINE-7 EXCURSION', destination: 'Highlands Ridge Terminal', eta: '12 min', status: 'CALIBRATING', color: 'text-cyan-400 animate-pulse' },
                { line: 'LINE-1 COASTAL SHUTTLE', destination: 'Whispering Cove Sand Suites', eta: '22 min', status: 'ON TIME', color: 'text-emerald-400' }
              ].map((transit) => (
                <div key={transit.line} className="p-3.5 bg-zinc-950/45 border border-zinc-800/40 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-lg">
                      <Compass className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">{transit.line}</span>
                      <span className="text-zinc-500 mt-0.5 block">Direction: {transit.destination}</span>
                    </div>
                  </div>

                  <div className="text-right flex flex-col items-end">
                    <span className="font-bold text-white">{transit.eta}</span>
                    <span className={`text-[9px] font-bold uppercase mt-0.5 block ${transit.color}`}>{transit.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Crowd Density (4 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Crowd density indicator radial meter */}
          <div className="cyber-card p-6 rounded-2xl border-glow-indigo flex flex-col gap-5">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-zinc-500 uppercase">Sector Crowd Index</span>
              <span className="text-cyan-400">STATE: MODERATE</span>
            </div>

            {/* Radial SVG meter */}
            <div className="flex items-center justify-center py-4">
              <div className="w-36 h-36 relative flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(63,63,70,0.15)" strokeWidth="8" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    fill="none" 
                    stroke="#06b6d4" 
                    strokeWidth="8" 
                    strokeDasharray="163 251.2" // 65% capacity
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-none font-mono">
                  <span className="text-3xl font-extrabold text-white text-glow-cyan">65%</span>
                  <span className="text-[9px] text-zinc-500 uppercase mt-2">DENSITY LEVEL</span>
                </div>
              </div>
            </div>

            {/* Hour summary alerts */}
            <div className="p-3 bg-zinc-950/60 border border-zinc-800/80 rounded-xl space-y-2 font-mono text-[10px]">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>OPTIMAL ENTRY RADAR</span>
                </span>
                <span className="font-bold text-white">08:00 AM - 10:30 AM</span>
              </div>
              <p className="text-[9px] text-zinc-500 leading-normal font-sans pt-1 border-t border-zinc-800/40">
                AURA forecasts crowd volume drop of approximately 42% before 10:00 AM. Strongly suggested to synchronize itineraries accordingly.
              </p>
            </div>
          </div>

          {/* Environmental alerts & tickers */}
          <div className="p-5 rounded-2xl bg-zinc-900/25 border border-zinc-800/80 space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800/80 pb-2.5">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <h3 className="font-semibold text-white font-mono text-xs uppercase">Security Alerts Ticker</h3>
            </div>

            <div className="space-y-3 font-mono text-[10px]">
              {alerts.map((alert, i) => (
                <div key={i} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-start gap-3">
                  <div className="p-1 rounded bg-rose-500/10 text-rose-400 shrink-0 mt-0.5">
                    <span>!</span>
                  </div>
                  <div className="text-[9px] text-zinc-400 leading-relaxed font-sans">
                    {alert}
                  </div>
                </div>
              ))}

              <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-[9px] text-zinc-400 leading-relaxed font-sans">
                  SPATIAL SHIELD ACTIVE: Local drone vectors reporting stable navigation indices. No atmospheric anomalies observed.
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
