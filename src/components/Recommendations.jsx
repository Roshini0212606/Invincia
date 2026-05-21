import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { 
  Sparkles, 
  MapPin, 
  Clock, 
  TrendingUp, 
  Plus, 
  Heart,
  Coffee,
  Compass,
  UtensilsCrossed,
  Music,
  ShoppingBag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Recommendations() {
  const { mood, setMood, activeTrip } = useTravel();
  const [activeCategory, setActiveCategory] = useState('All');

  // Multi-variant mock recommendations matching specific moods
  const spotsData = [
    {
      id: 's1',
      name: 'The Cyber-Lantern Tea House',
      category: 'Cafes',
      mood: 'relaxed',
      rating: '4.9',
      match: '98%',
      cost: '₹₹',
      image: 'https://images.unsplash.com/photo-1545048702-79362596cdc9?auto=format&fit=crop&w=600&q=80',
      description: 'Quiet subterranean tea room featuring hand-whisked matcha, low glowing paper lanterns, and simulated water-stream audio loops.',
      tags: ['Low Crowd', 'Organic', 'Aesthetic']
    },
    {
      id: 's2',
      name: 'Ascent Ridge Skyclimb',
      category: 'Adventure',
      mood: 'adventurous',
      rating: '4.8',
      match: '95%',
      cost: '₹₹₹',
      image: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=600&q=80',
      description: 'Elevated basalt cliffside paths offering professional vertical climbing and high-velocity drone capture modules.',
      tags: ['High Altitude', 'Adrenaline', 'Drone Sync']
    },
    {
      id: 's3',
      name: 'Whispering Cove Sand Suites',
      category: 'Lodging',
      mood: 'romantic',
      rating: '4.9',
      match: '99%',
      matchReason: 'AURA analyzed your couple parameters and matching ocean breeze vectors.',
      cost: '₹₹₹₹',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      description: 'Private isolated beach cabanas looking over endless indigo water. Automated bioluminescent sand lights active after 08:00 PM.',
      tags: ['Private Ocean', 'Bioluminescent', 'Gourmet Dining']
    },
    {
      id: 's4',
      name: 'Nebula Molecular Gastrolab',
      category: 'Restaurants',
      mood: 'romantic',
      rating: '4.7',
      match: '94%',
      cost: '₹₹₹',
      image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80',
      description: 'Multi-sensory dining lounge displaying holographic flavor profiles and plating engineered cuisine around micro-atmospheres.',
      tags: ['Holographic Plates', 'Molecular', 'Curated Sounds']
    },
    {
      id: 's5',
      name: 'Silent Cedar Biosphere',
      category: 'Nature',
      mood: 'stressed', // stress relief
      rating: '4.9',
      match: '97%',
      matchReason: 'Stress markers detected in AURA journal entries. Cedar oxygen saturation is 12% higher here.',
      cost: 'Free',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
      description: 'Densely mossed quiet woodland trails protected by geodesic dome shieldings. Perfect zone for neuro-balancing and meditative strolls.',
      tags: ['Pure Oxygen', 'Zero Signal', 'Silent Zone']
    },
    {
      id: 's6',
      name: 'The Quantum Byte Vault',
      category: 'Shopping',
      mood: 'adventurous',
      rating: '4.6',
      match: '91%',
      cost: '₹₹',
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
      description: 'High-tech electronics bazaar selling retro mechanical chipsets, modern cybernetic accessories, and glowing wearable hardware.',
      tags: ['Cyber Hardware', 'Unique', 'Tech Stalls']
    },
    {
      id: 's7',
      name: 'Aether Float Floating Sanctuary',
      category: 'Relaxation',
      mood: 'stressed', // stress relief
      rating: '4.8',
      match: '96%',
      cost: '₹₹₹',
      image: 'https://images.unsplash.com/photo-1519823551278-64ac928349d2?auto=format&fit=crop&w=600&q=80',
      description: 'High-density Epsom salt capsules optimized for zero gravity floating state, calming ambient frequencies, and warm water sheets.',
      tags: ['Zero Gravity', 'Ambient Sound', 'Deep Calm']
    },
    {
      id: 's8',
      name: 'Old-Quarter Scroll Archives',
      category: 'Sightseeing',
      mood: 'relaxed',
      rating: '4.7',
      match: '92%',
      cost: 'Free',
      image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80',
      description: 'Century-old archives storing vintage map scroll blueprints and antique compass instruments. Very peaceful.',
      tags: ['Vintage Map', 'Quiet', 'Historic']
    }
  ];

  const moodOptions = [
    { id: 'relaxed', label: 'Curious / Relaxed', color: 'cyan', icon: Coffee },
    { id: 'adventurous', label: 'Brave / Adventurous', color: 'indigo', icon: Compass },
    { id: 'stressed', label: 'Tired / Stressed', color: 'rose', icon: TrendingUp }, // high recommendation to ease stress
    { id: 'romantic', label: 'Dreamy / Romantic', color: 'rose', icon: Heart }
  ];

  const categories = ['All', 'Cafes', 'Restaurants', 'Adventure', 'Shopping', 'Relaxation'];

  const filteredSpots = spotsData.filter(spot => {
    const categoryMatches = activeCategory === 'All' || spot.category === activeCategory;
    const moodMatches = spot.mood === mood;
    return categoryMatches && moodMatches;
  });

  return (
    <div className="flex-1 min-h-screen p-8 bg-zinc-950 flex flex-col overflow-y-auto">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-8 mt-12">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AURA PERSONALIZED VECTOR COMPATIBILITY SCANNER</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Mood-Synched Radar</h2>
          <p className="text-zinc-400 text-sm mt-0.5">Recommendations recalculating dynamically relative to your active emotional spectrum.</p>
        </div>
      </div>

      {/* Mood Selector Buttons */}
      <div className="mb-8 space-y-3">
        <label className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Select Emotional Waveform</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {moodOptions.map(m => {
            const Icon = m.icon;
            const isSelected = mood === m.id;
            
            return (
              <button
                key={m.id}
                onClick={() => setMood(m.id)}
                className={`py-4 px-5 rounded-2xl border font-bold text-sm tracking-wider flex items-center justify-center gap-2.5 transition-all duration-300 relative overflow-hidden group
                  ${isSelected
                    ? m.id === 'relaxed' ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)] border-glow-cyan' :
                      m.id === 'adventurous' ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)] border-glow-indigo' :
                      'bg-rose-500/10 border-rose-500/50 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.15)] border-glow-rose'
                    : 'bg-zinc-900/35 border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                  }
                `}
              >
                <Icon className={`w-4 h-4 transition-transform duration-300 ${isSelected ? 'scale-115' : 'group-hover:scale-120'}`} />
                <span>{m.label}</span>
                {isSelected && (
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5
                    ${m.id === 'relaxed' ? 'bg-cyan-400' : m.id === 'adventurous' ? 'bg-indigo-400' : 'bg-rose-400'}
                  `} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Toggles */}
      <div className="flex items-center gap-2 border-b border-zinc-800/60 pb-4 mb-6 overflow-x-auto">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider border transition-all duration-200
              ${activeCategory === cat
                ? 'bg-zinc-800 border-zinc-700 text-white shadow-inner'
                : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-300'
              }
            `}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Main Grid display of dynamic cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredSpots.map((spot, index) => (
            <motion.div
              layout
              key={spot.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="cyber-card rounded-2xl overflow-hidden border border-zinc-800/80 flex flex-col group h-[390px]"
            >
              {/* Card Image section */}
              <div className="h-44 relative w-full overflow-hidden bg-zinc-900 border-b border-zinc-800/80">
                <img 
                  src={spot.image} 
                  alt={spot.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Glowing compatibility chip */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-zinc-950/80 border border-cyan-500/20 backdrop-blur text-[10px] font-mono text-cyan-400 font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>{spot.match} MATCH</span>
                </div>

                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-lg bg-zinc-950/80 text-[10px] font-mono text-zinc-300">
                  {spot.cost}
                </div>
              </div>

              {/* Card Content section */}
              <div className="p-5 flex-1 flex flex-col gap-3 justify-between">
                <div className="space-y-1">
                  <div className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase">{spot.category}</div>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors duration-200 truncate">
                    {spot.name}
                  </h3>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-sans line-clamp-3">
                    {spot.description}
                  </p>
                </div>

                {/* Tags and compatibility reason */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {spot.tags.map(t => (
                      <span key={t} className="text-[8px] font-mono font-bold tracking-wider border border-zinc-800 bg-zinc-900/40 text-zinc-400 px-2 py-0.5 rounded uppercase">
                        {t}
                      </span>
                    ))}
                  </div>

                  {spot.matchReason && (
                    <div className="text-[9px] text-cyan-400 font-mono border-t border-cyan-500/10 pt-2 flex items-start gap-1">
                      <span>✦</span>
                      <span>{spot.matchReason}</span>
                    </div>
                  )}

                  {/* Add action button */}
                  <div className="flex items-center justify-between border-t border-zinc-800/60 pt-2 text-[11px] font-mono">
                    <span className="text-zinc-500 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Low Crowd</span>
                    </span>
                    <button className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer transition-colors duration-200">
                      <Plus className="w-4 h-4" />
                      <span>LOG ACTIVITY</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
