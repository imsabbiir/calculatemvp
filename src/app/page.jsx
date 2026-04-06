"use client";

import React, { useState, useMemo } from 'react';
import { Target, Package, TrendingUp, ChevronRight, CheckCircle2 } from 'lucide-react';

// --- Preloaded Data ---
const INVENTORY = {
  sports: { 
    name: "Premium Cricket Bat", 
    cost: 20, 
    price: 70, 
    plan: "Partner with local cricket academies and run hyper-targeted Facebook ads for weekend league players." 
  },
  electronics: { 
    name: "Wireless ANC Headphones", 
    cost: 45, 
    price: 120, 
    plan: "Create 'Unboxing' style TikTok reels focusing on noise cancellation for students and travelers." 
  },
  home: { 
    name: "Ergonomic Desk Lamp", 
    cost: 15, 
    price: 55, 
    plan: "Market on Pinterest and LinkedIn to remote professionals focusing on eye-strain relief." 
  }
};

export default function ProfitMVP() {
  const [target, setTarget] = useState("");
  const [niche, setNiche] = useState("sports");
  const [showResult, setShowResult] = useState(false);

  // Logic: Calculate values based on inputs
  const analytics = useMemo(() => {
    const product = INVENTORY[niche];
    const targetVal = parseFloat(target) || 0;
    const profitPerUnit = product.price - product.cost;
    const unitsNeeded = profitPerUnit > 0 ? Math.ceil(targetVal / profitPerUnit) : 0;
    const dailyUnits = (unitsNeeded / 30).toFixed(1);

    return { ...product, profitPerUnit, unitsNeeded, dailyUnits };
  }, [target, niche]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-indigo-600 p-8 text-white text-center md:text-left">
          <h1 className="text-3xl font-extrabold tracking-tight">ProfitPilot</h1>
          <p className="text-indigo-100 mt-2 opacity-90 font-medium">Data-driven product scaling MVP.</p>
        </div>

        <div className="p-8">
          {/* Input Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-2">
              <label className="flex items-center text-xs font-black text-slate-500 uppercase tracking-widest">
                <Target size={14} className="mr-2 text-indigo-500" /> Target Monthly Profit
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                <input 
                  type="number"
                  value={target}
                  onChange={(e) => { setTarget(e.target.value); setShowResult(false); }}
                  placeholder="5000"
                  className="w-full pl-10 pr-4 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl outline-none transition-all font-semibold text-lg"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="flex items-center text-xs font-black text-slate-500 uppercase tracking-widest">
                <Package size={14} className="mr-2 text-indigo-500" /> Market Niche
              </label>
              <select 
                value={niche}
                onChange={(e) => { setNiche(e.target.value); setShowResult(false); }}
                className="w-full px-4 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl outline-none transition-all font-semibold text-lg appearance-none cursor-pointer"
              >
                <option value="sports">Sports Gear (Cricket)</option>
                <option value="electronics">Consumer Tech</option>
                <option value="home">Home Office</option>
              </select>
            </div>
          </div>

          <button 
            onClick={() => setShowResult(true)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 rounded-2xl transition-all shadow-lg shadow-indigo-100 active:scale-95 flex items-center justify-center gap-2 text-lg mb-4"
          >
            Calculate Growth Plan <ChevronRight size={20} />
          </button>

          {/* Result Section */}
          {showResult && target > 0 && (
            <div className="mt-10 space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
              
              {/* Product Highlight */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-900 p-6 rounded-2xl shadow-xl">
                <div>
                  <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Winning Product</p>
                  <h2 className="text-2xl font-bold text-white">{analytics.name}</h2>
                </div>
                <div className="text-center md:text-right bg-white/10 p-3 rounded-xl backdrop-blur-sm min-w-30">
                  <p className="text-slate-400 text-[10px] font-bold uppercase">Profit/Unit</p>
                  <p className="text-2xl font-black text-indigo-400">${analytics.profitPerUnit}</p>
                </div>
              </div>

              {/* Math Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 border-2 border-slate-100 rounded-2xl bg-white shadow-sm flex flex-col items-center text-center">
                  <p className="text-slate-400 font-bold text-xs uppercase mb-2 tracking-tighter">Total Monthly Sales</p>
                  <span className="text-5xl font-black text-slate-800 tracking-tight">{analytics.unitsNeeded}</span>
                  <span className="text-slate-500 text-xs font-medium mt-1 italic">Units required</span>
                </div>

                <div className="p-6 border-2 border-slate-100 rounded-2xl bg-white shadow-sm flex flex-col items-center text-center">
                  <p className="text-slate-400 font-bold text-xs uppercase mb-2 tracking-tighter">Daily Sales Velocity</p>
                  <span className="text-5xl font-black text-indigo-600 tracking-tight">{analytics.dailyUnits}</span>
                  <span className="text-slate-500 text-xs font-medium mt-1 italic">Sales per day</span>
                </div>
              </div>

              {/* Action Plan */}
              <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-3xl relative">
                <h3 className="text-emerald-900 font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-emerald-600" /> Strategic Action Plan
                </h3>
                <p className="text-emerald-800 leading-relaxed font-medium text-sm">
                  {analytics.plan}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}