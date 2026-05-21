import React from 'react';
import { useTravel } from '../context/TravelContext';
import { 
  Compass, 
  Map, 
  Heart, 
  PieChart, 
  Activity, 
  MessageSquare,
  Sparkles,
  Terminal,
  LogOut
} from 'lucide-react';

export default function Sidebar() {
  const { activeTab, setActiveTab, activeTrip, setActiveTrip } = useTravel();

  const navigation = [
    { id: 'dashboard', name: 'Command Center', icon: Terminal, disabled: !activeTrip },
    { id: 'itinerary', name: 'Holo-Itinerary', icon: Map, disabled: !activeTrip },
    { id: 'recommendations', name: 'Mood Matching', icon: Sparkles, disabled: !activeTrip },
    { id: 'memories', name: 'Chrono-Journal', icon: Heart },
    { id: 'expenses', name: 'Aether Budget', icon: PieChart, disabled: !activeTrip },
    { id: 'insights', name: 'Space-Time Feed', icon: Activity, disabled: !activeTrip },
  ];

  return (
    <aside className="w-64 border-r border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md flex flex-col h-screen sticky top-0">
      {/* Brand Logo Header */}
      <div className="p-6 border-b border-zinc-800/60 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 animate-pulse-slow">
          <Compass className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-wide text-glow-cyan">INVINCIA AI</h1>
          <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Neo-Path Ecosystem</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {activeTrip && (
          <div className="mb-6 px-3 py-2.5 rounded-lg bg-zinc-900/30 border border-zinc-800/50 flex flex-col">
            <span className="text-[9px] text-zinc-500 font-mono tracking-wider uppercase">Active Mapped Sector</span>
            <span className="text-sm font-medium text-cyan-400 truncate mt-0.5">{activeTrip.destination}</span>
            <span className="text-[10px] text-zinc-400 mt-1">{activeTrip.days} Days · {activeTrip.budgetTier}</span>
          </div>
        )}

        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => !item.disabled && setActiveTab(item.id)}
              disabled={item.disabled}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 relative group
                ${item.disabled 
                  ? 'text-zinc-600 cursor-not-allowed opacity-55' 
                  : isActive
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 border-glow-cyan'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50 border border-transparent'
                }
              `}
            >
              <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-115'}`} />
              <span>{item.name}</span>
              
              {isActive && (
                <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-cyan-400 pulse-dot" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer / Quick Reset */}
      <div className="p-4 border-t border-zinc-800/60 flex flex-col gap-2">
        {activeTrip && (
          <button
            onClick={() => {
              setActiveTrip(null);
              setActiveTab('portal');
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-800 bg-zinc-900/20 text-xs text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50 hover:border-zinc-700 transition-all duration-200"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit Sector Mission</span>
          </button>
        )}
        <div className="text-[10px] text-zinc-600 font-mono text-center pt-2">
          SYS-VER v4.9 // ONLINE
        </div>
      </div>
    </aside>
  );
}
