import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { 
  Sparkles, 
  BookOpen, 
  Image, 
  Calendar, 
  Plus, 
  MapPin, 
  Heart,
  Eye,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MemoryJournal() {
  const { memories, addMemory, activeTrip } = useTravel();
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80');
  const [expandedMemory, setExpandedMemory] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    addMemory({
      title,
      notes,
      destination: destination || activeTrip?.destination,
      image: selectedPhoto
    });
    // Reset form
    setTitle('');
    setNotes('');
    setDestination('');
    setShowAddModal(false);
  };

  const photoPresets = [
    { name: 'Tokyo Neon', url: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=800&q=80' },
    { name: 'Paris Cafe', url: 'https://images.unsplash.com/photo-1545048702-79362596cdc9?auto=format&fit=crop&w=800&q=80' },
    { name: 'Santorini Coast', url: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80' },
    { name: 'Iceland Lights', url: 'https://images.unsplash.com/photo-1504893524553-ac55fce698be?auto=format&fit=crop&w=800&q=80' },
    { name: 'Beach Sunset', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' }
  ];

  return (
    <div className="flex-1 min-h-screen p-8 bg-zinc-950 flex flex-col overflow-y-auto">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-8 mt-12">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI QUANTUM DIARY & NARRATIVE CHRONOLOGY ENGINE</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Chrono-Memory Journal</h2>
          <p className="text-zinc-400 text-sm mt-0.5">Capturing travel memories, generating summaries, and stitching Polaroid scrapbook timelines.</p>
        </div>

        {/* Add Memory Button */}
        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-black font-bold font-display text-xs tracking-wider flex items-center gap-2 relative shadow-[0_0_20px_rgba(6,182,212,0.15)]"
        >
          <Plus className="w-4 h-4 text-black" />
          <span>JOURNAL NEW MILESTONE</span>
        </button>
      </div>

      {/* Grid of Polaroid memories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {memories.map((mem) => (
            <motion.div
              layoutId={`mem-card-${mem.id}`}
              key={mem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900/35 border border-zinc-800/80 p-4.5 rounded-xl hover:border-zinc-700/60 transition-all duration-300 shadow-lg flex flex-col gap-4 cursor-pointer group hover:-translate-y-1"
              onClick={() => setExpandedMemory(mem)}
            >
              {/* Polaroid Photo Frame */}
              <div className="h-56 relative w-full overflow-hidden bg-zinc-950 border border-zinc-800/50 rounded-lg">
                <img 
                  src={mem.image} 
                  alt={mem.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  loading="lazy"
                />
                
                {/* Polaroid Border highlight */}
                <div className="absolute inset-0 border border-white/5 rounded-lg" />
              </div>

              {/* Polaroid White Lower Space */}
              <div className="px-1 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{mem.date}</span>
                    </span>
                    <span className="flex items-center gap-1 font-semibold uppercase">
                      <MapPin className="w-3 h-3 text-rose-500" />
                      <span>{mem.destination}</span>
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors duration-200 truncate mt-1">
                    {mem.title}
                  </h3>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-sans line-clamp-2 mt-1">
                    {mem.notes}
                  </p>
                </div>

                {/* AI generated summary indicator overlay */}
                <div className="text-[9px] font-mono text-cyan-400 bg-cyan-500/5 border border-cyan-500/10 p-2 rounded flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
                  <span className="truncate">{mem.caption}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Dialog for adding memory (simulating upload) */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-bold text-white text-base">Write Aether Voyage Memory</h3>
                </div>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="text-zinc-500 hover:text-zinc-300 text-sm font-mono"
                >
                  [CLOSE]
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono text-zinc-500 uppercase">Memory Title</label>
                  <input 
                    type="text" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="e.g. Quiet rain under bullet train tracks" 
                    className="w-full py-3 px-4 rounded-xl text-sm glass-input font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-zinc-500 uppercase">Destination Coordinate</label>
                    <input 
                      type="text" 
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder={activeTrip?.destination || "Paris, France"} 
                      className="w-full py-3 px-4 rounded-xl text-sm glass-input font-medium"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-zinc-500 uppercase">Aura Image Vector</label>
                    <select 
                      value={selectedPhoto}
                      onChange={(e) => setSelectedPhoto(e.target.value)}
                      className="w-full py-3 px-4 rounded-xl text-sm glass-input font-medium appearance-none"
                    >
                      {photoPresets.map(p => (
                        <option key={p.name} value={p.url} className="bg-zinc-950 text-white">{p.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono text-zinc-500 uppercase">Personal Notes</label>
                  <textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows="3"
                    required
                    placeholder="Describe what occurred, sounds heard, or emotional vibe..."
                    className="w-full py-3 px-4 rounded-xl text-sm glass-input font-medium resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-black font-bold font-display text-sm tracking-wider rounded-xl transition-all duration-200 flex items-center justify-center gap-2 relative shadow-lg"
                >
                  <Sparkles className="w-4 h-4 animate-spin text-black" />
                  <span>TRANSMIT & DIARIZE MEMORY</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Drawer overlay for expanded Polaroid details */}
      <AnimatePresence>
        {expandedMemory && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              layoutId={`mem-card-${expandedMemory.id}`}
              className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-[0_0_50px_rgba(6,182,212,0.15)]"
            >
              {/* Photo section */}
              <div className="md:w-1/2 h-72 md:h-auto relative bg-zinc-950 border-b md:border-b-0 md:border-r border-zinc-800">
                <img 
                  src={expandedMemory.image} 
                  alt={expandedMemory.title} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content and Story section */}
              <div className="md:w-1/2 p-6 flex flex-col justify-between gap-5 relative">
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{expandedMemory.date}</span>
                    </span>
                    <span className="flex items-center gap-1 font-semibold uppercase">
                      <MapPin className="w-3 h-3 text-rose-500" />
                      <span>{expandedMemory.destination}</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white leading-tight border-b border-zinc-800/80 pb-2.5">
                    {expandedMemory.title}
                  </h3>

                  <div className="space-y-3.5 overflow-y-auto max-h-56 pr-2">
                    <div>
                      <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block">DRAFTER NOTES</span>
                      <p className="text-[11px] text-zinc-300 font-sans mt-0.5 leading-relaxed italic">"{expandedMemory.notes}"</p>
                    </div>
                    
                    <div className="p-3 bg-zinc-950/60 border border-zinc-800/80 rounded-xl">
                      <span className="text-[8px] font-mono text-cyan-400 uppercase tracking-widest block flex items-center gap-1 font-bold">
                        <Sparkles className="w-3 h-3 text-cyan-400" />
                        <span>AI STORY GENERATOR RECAP</span>
                      </span>
                      <p className="text-[10px] text-zinc-400 font-sans mt-1.5 leading-relaxed">
                        {expandedMemory.story}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-800/80 pt-3">
                  <div className="text-[9px] font-mono text-zinc-500 uppercase">MEM-INDEX: #HOLO-{expandedMemory.id}</div>
                  <button 
                    onClick={() => setExpandedMemory(null)}
                    className="px-3.5 py-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700 bg-zinc-950 text-[10px] font-mono text-zinc-400 hover:text-zinc-200 transition-all duration-200"
                  >
                    CLOSE COMMAND
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
