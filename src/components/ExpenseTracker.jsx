import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { 
  DollarSign, 
  Plus, 
  PieChart, 
  TrendingUp, 
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  ShoppingBag,
  Compass,
  Utensils,
  Hotel
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ExpenseTracker() {
  const { expenses, addExpense, activeTrip } = useTravel();
  const [showAddForm, setShowAddForm] = useState(false);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food & Dining');
  const [description, setDescription] = useState('');

  if (!activeTrip) return null;

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const budgetLimit = activeTrip.budgetLimit;
  const percentUsed = Math.min((totalSpent / budgetLimit) * 100, 100);

  // Group expenses by category
  const categoriesMap = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const totalFood = categoriesMap['Food & Dining'] || 0;
  const totalHotel = categoriesMap['Hotel & Lodging'] || 0;
  const totalTransport = categoriesMap['Transport'] || 0;
  const totalShopping = categoriesMap['Shopping'] || 0;

  // Render icons dynamically
  const getCategoryIcon = (cat) => {
    if (cat === 'Food & Dining') return Utensils;
    if (cat === 'Hotel & Lodging') return Hotel;
    if (cat === 'Transport') return Compass;
    return ShoppingBag;
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!amount || !description.trim()) return;
    addExpense({
      amount,
      category,
      description
    });
    setAmount('');
    setDescription('');
    setShowAddForm(false);
  };

  // Generate simple, beautiful SVG Pie Chart ring values
  // With 4 main categories
  const categoriesList = [
    { name: 'Hotel', amount: totalHotel, color: '#6366f1' },
    { name: 'Food', amount: totalFood, color: '#06b6d4' },
    { name: 'Transit', amount: totalTransport, color: '#10b981' },
    { name: 'Shopping', amount: totalShopping, color: '#f43f5e' }
  ];

  const chartTotal = categoriesList.reduce((acc, c) => acc + c.amount, 0) || 1;
  
  // Calculate dash offset values for visual ring
  let accumulatedAngle = 0;
  const svgCategories = categoriesList.map(c => {
    const percentage = c.amount / chartTotal;
    const strokeDash = percentage * 251.2; // 2 * PI * R (R=40)
    const dashOffset = 251.2 - strokeDash;
    const rotation = accumulatedAngle * 3.6; // fraction of 360
    accumulatedAngle += percentage * 100;
    return { ...c, strokeDash, dashOffset, rotation };
  });

  return (
    <div className="flex-1 min-h-screen p-8 bg-zinc-950 flex flex-col overflow-y-auto">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6 mb-8 mt-12">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
            <PieChart className="w-3.5 h-3.5" />
            <span>AI QUANTUM BUDGET FORECASTING SYSTEM ACTIVE</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Aether Budget & Analytics</h2>
          <p className="text-zinc-400 text-sm mt-0.5">Real-time expenditure audit, visual division, and predictive limit notifications.</p>
        </div>

        {/* Quick Add Expense */}
        <button
          onClick={() => setShowAddForm(prev => !prev)}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-black font-bold font-display text-xs tracking-wider flex items-center gap-2 relative shadow-[0_0_20px_rgba(6,182,212,0.15)]"
        >
          <Plus className="w-4 h-4 text-black" />
          <span>LOG CURRENT EXPENSE</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Column: Visual Analytics HUD & SVG Chart (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Visual Progress card */}
          <div className="cyber-card p-6 rounded-2xl border-glow-cyan flex flex-col gap-5">
            <div className="flex items-center justify-between font-mono">
              <span className="text-[10px] text-zinc-500 uppercase">Voyage Budget Sync</span>
              <span className="text-[10px] text-cyan-400">STATE: OPTIMAL</span>
            </div>

            <div className="flex items-end justify-between">
              <div>
                <span className="text-[10px] text-zinc-400 font-mono block">TOTAL EXPENDED</span>
                <span className="text-3xl font-extrabold font-mono text-white mt-1">₹{totalSpent.toLocaleString()}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-zinc-500 font-mono block">LIMIT THRESHOLD</span>
                <span className="text-base font-bold font-mono text-zinc-400">₹{budgetLimit.toLocaleString()}</span>
              </div>
            </div>

            {/* Neon Slider gauge */}
            <div className="space-y-1.5 pt-2">
              <div className="h-2 w-full bg-zinc-900 border border-zinc-800 rounded-full overflow-hidden relative">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-rose-500 transition-all duration-500" 
                  style={{ width: `${percentUsed}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500">
                <span>0% SYNCHRONIZATION</span>
                <span className={percentUsed > 80 ? 'text-rose-400 font-bold' : 'text-cyan-400'}>
                  {percentUsed.toFixed(1)}% EXHAUSTED
                </span>
                <span>100% LIMIT</span>
              </div>
            </div>
          </div>

          {/* SVG Category Ring and Legend list */}
          <div className="p-6 rounded-2xl bg-zinc-900/25 border border-zinc-800/80 flex flex-col sm:flex-row items-center gap-6">
            
            {/* SVG Pie Ring */}
            <div className="w-32 h-32 relative shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(63,63,70,0.15)" strokeWidth="10" />
                
                {svgCategories.map((c, i) => (
                  <circle
                    key={c.name}
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke={c.color}
                    strokeWidth="10"
                    strokeDasharray={`${c.strokeDash} 251.2`}
                    strokeDashoffset={c.dashOffset}
                    className="transition-all duration-500"
                    style={{ transformOrigin: '50px 50px', transform: `rotate(${c.rotation}deg)` }}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col leading-none font-mono">
                <span className="text-[9px] text-zinc-500 uppercase">Audit</span>
                <span className="text-xs font-bold text-zinc-300 mt-1">{expenses.length} Items</span>
              </div>
            </div>

            {/* Legend checklist */}
            <div className="flex-1 w-full space-y-2.5 font-mono text-[10px]">
              {svgCategories.map(c => (
                <div key={c.name} className="flex items-center justify-between p-2 bg-zinc-950/40 border border-zinc-800/40 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
                    <span className="text-zinc-400 font-bold">{c.name.toUpperCase()}</span>
                  </div>
                  <span className="font-bold text-white">₹{c.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>

          </div>

          {/* AI Predictive Overrun Engine Warning */}
          <div className="p-4.5 rounded-2xl bg-rose-500/5 border border-rose-500/20 flex gap-3 flex-col sm:flex-row">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-[9px] text-rose-400 font-mono font-bold uppercase tracking-wider block">AURA Budget Risk Analysis</span>
              <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">
                {totalSpent > budgetLimit * 0.7 
                  ? 'CRITICAL THRESHOLD: Expenses have breached 70%. High probability of budget limit violation. Switching to Metro routes is strongly advised.'
                  : 'STABLE SECTOR: Current daily velocity maps smoothly onto planned parameters. Shopping segments have low overrun margins remaining.'
                }
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Ledger list & Add form (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Add Expense Form Drawer */}
          <AnimatePresence>
            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="cyber-card p-5 rounded-2xl border-glow-indigo overflow-hidden"
              >
                <form onSubmit={handleAddSubmit} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-3">
                    <h3 className="font-bold text-xs text-white font-mono uppercase tracking-wider">Log Real-Time Expense</h3>
                    <button type="button" onClick={() => setShowAddForm(false)} className="text-[10px] font-mono text-zinc-500 hover:text-zinc-300">[HIDE]</button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-mono text-zinc-500 uppercase">Cost (INR)</label>
                      <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                        placeholder="e.g. 1500" 
                        className="w-full py-3 px-4 rounded-xl text-sm glass-input font-medium"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-mono text-zinc-500 uppercase">Category Segment</label>
                      <select 
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full py-3 px-4 rounded-xl text-sm glass-input font-medium appearance-none"
                      >
                        {['Food & Dining', 'Hotel & Lodging', 'Transport', 'Shopping'].map(c => (
                          <option key={c} value={c} className="bg-zinc-950 text-white">{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-zinc-500 uppercase">Expense Description</label>
                    <input 
                      type="text" 
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                      placeholder="e.g. Premium dinner at local glass gastropub" 
                      className="w-full py-3 px-4 rounded-xl text-sm glass-input font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-cyan-400 to-indigo-500 text-black font-bold font-display text-xs tracking-widest rounded-xl hover:from-cyan-300 hover:to-indigo-400 transition-colors"
                  >
                    DEPLOY FINANCIAL ENTRY
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Core Expense Table List */}
          <div className="p-6 rounded-2xl bg-zinc-900/25 border border-zinc-800/80 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">Financial Ledger System</span>
              <span className="text-[10px] text-zinc-500 font-mono">{expenses.length} SYNCHRONIZED ENTRIES</span>
            </div>

            <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {expenses.map((exp) => {
                  const Icon = getCategoryIcon(exp.category);
                  return (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-800/60 flex items-center justify-between gap-4 group hover:border-zinc-700/60 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        {/* Icon */}
                        <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-cyan-400 transition-colors shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-white truncate">{exp.description}</h4>
                          <span className="text-[9px] text-zinc-500 font-mono tracking-wide uppercase mt-0.5 block">{exp.category}</span>
                        </div>
                      </div>

                      <div className="text-right font-mono flex flex-col items-end">
                        <span className="text-sm font-bold text-white">₹{exp.amount.toLocaleString()}</span>
                        <span className="text-[9px] text-zinc-500 mt-0.5">{exp.date}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Smart alternatives panel */}
          <div className="p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/25 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <TrendingDown className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-white">AURA Smart Cost Substitutions</h4>
                <p className="text-[10px] text-zinc-500 font-sans mt-0.5">Recommended alternatives mapped in real time to save funds.</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 font-mono text-[10px] text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 px-3.5 py-2.5 rounded-xl">
              <span>Switch Private Shuttles to Autonomous Metro</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-bold">SAVE ₹1,200</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
