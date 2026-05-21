import React, { useState, useRef, useEffect } from 'react';
import { useTravel } from '../context/TravelContext';
import { 
  Sparkles, 
  MessageSquare, 
  Send, 
  X, 
  Cpu, 
  TrendingUp, 
  Sun,
  Coffee,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AuraAssistant() {
  const { chatHistory, askAura, isTyping, activeTrip } = useTravel();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    askAura(inputText);
    setInputText('');
  };

  const quickPrompts = [
    { text: 'Suggest local food spots', icon: Coffee },
    { text: 'Verify budget limit risk', icon: TrendingUp },
    { text: 'SAT weather coordinates', icon: Sun },
    { text: 'Draft a short itinerary plan', icon: Sparkles }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-mono">
      
      {/* Floating Orb Activator */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-indigo-600 hover:from-cyan-300 hover:to-indigo-500 text-black flex items-center justify-center relative shadow-[0_0_25px_rgba(6,182,212,0.35)] pulse-dot cursor-pointer"
          >
            <MessageSquare className="w-6 h-6 text-black" />
            
            {/* Glowing outer orbit ring */}
            <div className="absolute inset-0 rounded-full border border-cyan-400 animate-ping opacity-25" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanded Holographic Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="w-96 h-[510px] cyber-card rounded-2xl border-glow-cyan overflow-hidden flex flex-col shadow-[0_0_50px_rgba(6,182,212,0.2)] bg-zinc-950/95"
          >
            {/* Terminal Header */}
            <div className="p-4 bg-zinc-900/85 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 pulse-dot shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-white tracking-wider flex items-center gap-1.5 uppercase">
                    AURA CORE CONSOLE
                  </h4>
                  <span className="text-[8px] text-zinc-500 font-bold block uppercase mt-0.5">BEACON STATUS: TRANSCEIVING</span>
                </div>
              </div>

              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Chat Body (Message logs) */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-[11px] leading-relaxed">
              {chatHistory.map((msg, i) => {
                const isAura = msg.sender === 'aura';
                return (
                  <div 
                    key={i} 
                    className={`flex flex-col max-w-[85%] ${isAura ? 'self-start items-start' : 'self-end items-end ml-auto'}`}
                  >
                    <div 
                      className={`p-3.5 rounded-xl border leading-normal whitespace-pre-line
                        ${isAura 
                          ? 'bg-zinc-900/40 border-zinc-800/80 text-zinc-300' 
                          : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.1)]'
                        }
                      `}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[8px] text-zinc-500 mt-1 font-mono">{msg.timestamp}</span>
                  </div>
                );
              })}

              {/* Pulsing loading state */}
              {isTyping && (
                <div className="flex flex-col max-w-[80%] self-start items-start">
                  <div className="p-3 rounded-xl bg-zinc-900/30 border border-zinc-800/60 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts Panel */}
            <div className="px-4 py-2 border-t border-zinc-900 space-y-2 select-none">
              <span className="text-[8px] text-zinc-500 uppercase tracking-widest block font-bold">Quick Direct Presets</span>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((p, index) => {
                  const Icon = p.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => askAura(p.text)}
                      className="px-2.5 py-1.5 rounded-lg border border-zinc-850 bg-zinc-900/35 hover:bg-zinc-900 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 transition-colors flex items-center gap-1.5 text-[9px] cursor-pointer"
                    >
                      <Icon className="w-3 h-3 text-cyan-400" />
                      <span>{p.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Console Input Footer */}
            <form onSubmit={handleSubmit} className="p-3 border-t border-zinc-800 bg-zinc-900/50 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask AURA for spatial recommendations..."
                className="flex-1 py-2.5 px-3.5 rounded-lg text-[10px] glass-input outline-none font-medium placeholder-zinc-500"
              />
              <button 
                type="submit"
                className="p-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-bold flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              >
                <Send className="w-3.5 h-3.5 text-black" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
