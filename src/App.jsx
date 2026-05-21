import React from 'react';
import { TravelProvider, useTravel } from './context/TravelContext';
import Sidebar from './components/Sidebar';
import LaunchPortal from './components/LaunchPortal';
import ItineraryPlanner from './components/ItineraryPlanner';
import Recommendations from './components/Recommendations';
import MemoryJournal from './components/MemoryJournal';
import ExpenseTracker from './components/ExpenseTracker';
import RealTimeInsights from './components/RealTimeInsights';
import AuraAssistant from './components/AuraAssistant';
import { 
  Terminal, 
  Sun, 
  Sparkles, 
  PieChart, 
  Heart,
  TrendingUp,
  Clock,
  Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function AppContent() {
  const { activeTab, setActiveTab, activeTrip, memories, expenses } = useTravel();

  // Helper to render active panel dynamically
  const renderActiveView = () => {
    switch (activeTab) {
      case 'portal':
        return <LaunchPortal />;
      case 'dashboard':
        return <DashboardView />;
      case 'itinerary':
        return <ItineraryPlanner />;
      case 'recommendations':
        return <Recommendations />;
      case 'memories':
        return <MemoryJournal />;
      case 'expenses':
        return <ExpenseTracker />;
      case 'insights':
        return <RealTimeInsights />;
      default:
        return <LaunchPortal />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-zinc-950 text-zinc-100 overflow-hidden font-sans">
      
      {/* Dynamic Navigation Sidebar */}
      {activeTab !== 'portal' && <Sidebar />}

      {/* Primary Layout Viewport */}
      <main className="flex-1 h-full overflow-hidden flex flex-col relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, cubicBezier: [0.4, 0, 0.2, 1] }}
            className="flex-1 h-full overflow-hidden flex flex-col"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>

        {/* Global floating AI assistant */}
        <AuraAssistant />
      </main>

    </div>
  );
}

// Inner Command Bridge (Main Dashboard summary view)
function DashboardView() {
  const { activeTrip, setActiveTab, memories, expenses } = useTravel();

  if (!activeTrip) return null;

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const remainingBudget = Math.max(activeTrip.budgetLimit - totalSpent, 0);
  const latestMemory = memories[0] || null;

  return (
    <div className="flex-1 min-h-screen p-8 bg-zinc-950 flex flex-col overflow-y-auto">
      
      {/* Command Bridge Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-8 mt-12">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
            <Terminal className="w-3.5 h-3.5" />
            <span>MISSION SECTOR DETECTED & ACTIVE</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight leading-none">
            Voyage Command Bridge
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Real-time orbital tracking for <span className="text-cyan-400 font-semibold">{activeTrip.destination}</span>.
          </p>
        </div>

        {/* Tactical Coordinates HUD */}
        <div className="flex items-center gap-3 font-mono text-[10px] text-zinc-400 bg-zinc-900/35 border border-zinc-800/80 p-3.5 rounded-xl">
          <div>VECTOR: SEC-903</div>
          <div className="text-zinc-600">·</div>
          <div>STATUS: SYNCED</div>
          <div className="text-zinc-600">·</div>
          <div className="text-emerald-400">FPS: 60</div>
        </div>
      </div>

      {/* Main Tactical Grid (4 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        
        {/* Card 1: Voyage Status (Weather/Insights) */}
        <div 
          onClick={() => setActiveTab('insights')}
          className="cyber-card p-5.5 rounded-2xl border border-zinc-800/80 cursor-pointer flex flex-col justify-between h-[190px]"
        >
          <div className="flex items-center justify-between border-b border-zinc-800/60 pb-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Climate Sync</span>
            <Sun className="w-4 h-4 text-cyan-400 animate-spin-slow" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white font-mono text-glow-cyan">{activeTrip.weather.temp}</div>
            <span className="text-xs text-zinc-300 font-sans block mt-1">{activeTrip.weather.status}</span>
          </div>
          <div className="text-[9px] font-mono text-cyan-400 flex items-center gap-1">
            <span>[VIEW FULL ATMOSPHERIC RADAR]</span>
          </div>
        </div>

        {/* Card 2: AI Recommendations */}
        <div 
          onClick={() => setActiveTab('recommendations')}
          className="cyber-card p-5.5 rounded-2xl border border-zinc-800/80 cursor-pointer flex flex-col justify-between h-[190px]"
        >
          <div className="flex items-center justify-between border-b border-zinc-800/60 pb-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">AURA Radar Match</span>
            <Sparkles className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <div className="text-xl font-bold text-white leading-tight">Mood-Synced Radar active</div>
            <p className="text-[10px] text-zinc-400 font-sans leading-relaxed mt-1">
              Top locations matched with current wave coordinates at 98% compatibility index.
            </p>
          </div>
          <div className="text-[9px] font-mono text-indigo-400">
            <span>[VIEW COMPATIBLE LOCATIONS]</span>
          </div>
        </div>

        {/* Card 3: Finance Progress */}
        <div 
          onClick={() => setActiveTab('expenses')}
          className="cyber-card p-5.5 rounded-2xl border border-zinc-800/80 cursor-pointer flex flex-col justify-between h-[190px]"
        >
          <div className="flex items-center justify-between border-b border-zinc-800/60 pb-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Aether Ledger</span>
            <PieChart className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white font-mono">₹{totalSpent.toLocaleString()} Spent</div>
            <div className="h-1.5 w-full bg-zinc-900 border border-zinc-850 rounded-full mt-2 overflow-hidden">
              <div 
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${Math.min((totalSpent / activeTrip.budgetLimit) * 100, 100)}%` }}
              />
            </div>
          </div>
          <div className="text-[9px] font-mono text-emerald-400 flex items-center justify-between">
            <span>[VIEW LEDGER DETAILS]</span>
            <span>₹{remainingBudget.toLocaleString()} REMAINING</span>
          </div>
        </div>

        {/* Card 4: Latest logged memory */}
        <div 
          onClick={() => setActiveTab('memories')}
          className="cyber-card p-5.5 rounded-2xl border border-zinc-800/80 cursor-pointer flex flex-col justify-between h-[190px] relative overflow-hidden"
        >
          {latestMemory ? (
            <>
              {/* Blurred image backdrop */}
              <div className="absolute inset-0 bg-zinc-950/70 z-10" />
              <img 
                src={latestMemory.image} 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover opacity-25"
              />
              
              <div className="flex items-center justify-between border-b border-zinc-850 pb-2 relative z-20">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Journal Capture</span>
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" />
              </div>
              <div className="relative z-20">
                <h4 className="text-sm font-bold text-white truncate">{latestMemory.title}</h4>
                <span className="text-[9px] font-mono text-zinc-400 block mt-0.5">{latestMemory.date} · {latestMemory.destination}</span>
              </div>
              <div className="text-[9px] font-mono text-rose-400 relative z-20">
                <span>[OPEN PHOTO SCRAPBOOK]</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Journal Capture</span>
                <Heart className="w-4 h-4 text-zinc-600" />
              </div>
              <div>
                <span className="text-xs text-zinc-400">No journal logs logged.</span>
              </div>
              <div className="text-[9px] font-mono text-zinc-500">
                <span>[TAP TO LOG FIRST ENTRY]</span>
              </div>
            </>
          )}
        </div>

      </div>

      {/* Horizontal chronological progression timeline */}
      <div className="p-6 rounded-2xl bg-zinc-900/25 border border-zinc-800/80 space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">Sector Chronology Track</span>
          <span className="text-[10px] text-zinc-500 font-mono">MISSION PROGRESS: ON COURSE</span>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-4">
          {activeTrip.itinerary.map((day, i) => (
            <React.Fragment key={day.day}>
              <div className="flex-1 flex items-center gap-3 w-full md:w-auto">
                {/* Checkpoint marker */}
                <div 
                  onClick={() => setActiveTab('itinerary')}
                  className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-cyan-500/40 flex items-center justify-center cursor-pointer shrink-0 transition-colors"
                >
                  <Clock className="w-4.5 h-4.5 text-cyan-400" />
                </div>
                
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold block">DAY 0{day.day}</span>
                  <span className="text-xs font-bold text-zinc-200 mt-0.5 truncate max-w-[130px] block">{day.theme}</span>
                </div>
              </div>
              
              {/* Connector dots */}
              {i < activeTrip.itinerary.length - 1 && (
                <div className="hidden md:block flex-1 h-[1px] bg-gradient-to-r from-cyan-500/30 to-indigo-500/30 border-t border-dashed border-zinc-800/80 self-center mx-2" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

    </div>
  );
}

export default function App() {
  return (
    <TravelProvider>
      <AppContent />
    </TravelProvider>
  );
}
