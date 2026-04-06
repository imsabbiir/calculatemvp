"use client";

import React, { useState, useMemo } from 'react';
import { Target, Package, TrendingUp, ChevronRight, CheckCircle2, DollarSign, Tag, Briefcase } from 'lucide-react';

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

  const analytics = useMemo(() => {
    const product = INVENTORY[niche];
    const targetVal = parseFloat(target) || 0;
    const profitPerUnit = product.price - product.cost;
    const unitsNeeded = profitPerUnit > 0 ? Math.ceil(targetVal / profitPerUnit) : 0;
    const dailyUnits = (unitsNeeded / 30).toFixed(1);
    const totalRevenue = unitsNeeded * product.price;

    return { ...product, profitPerUnit, unitsNeeded, dailyUnits, totalRevenue };
  }, [target, niche]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-indigo-600 p-8 text-white">
          <h1 className="text-3xl font-extrabold tracking-tight">ProfitPilot</h1>
          <p className="text-indigo-100 mt-2 opacity-90 font-medium">Detailed Financial MVP Breakdown</p>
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
            Generate Full Analysis <ChevronRight size={20} />
          </button>

          {/* Result Section */}
          {showResult && target > 0 && (
            <div className="mt-10 space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
              
              {/* Product Header */}
              <div className="bg-slate-900 p-6 rounded-2xl shadow-xl">
                <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Recommended Product</p>
                <h2 className="text-2xl font-bold text-white">{analytics.name}</h2>
              </div>

              {/* NEW: Unit Economics Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                  <p className="text-slate-400 text-[10px] font-bold uppercase mb-1 flex items-center">
                    <Tag size={12} className="mr-1" /> Buying Price
                  </p>
                  <p className="text-xl font-bold text-slate-700">${analytics.cost}</p>
                </div>
                <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                  <p className="text-slate-400 text-[10px] font-bold uppercase mb-1 flex items-center">
                    <DollarSign size={12} className="mr-1" /> Selling Price
                  </p>
                  <p className="text-xl font-bold text-slate-700">${analytics.price}</p>
                </div>
                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl shadow-sm">
                  <p className="text-indigo-500 text-[10px] font-bold uppercase mb-1 flex items-center">
                    <TrendingUp size={12} className="mr-1" /> Profit / Unit
                  </p>
                  <p className="text-xl font-black text-indigo-600">${analytics.profitPerUnit}</p>
                </div>
              </div>

              {/* Volume Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 border-2 border-slate-100 rounded-2xl bg-white flex flex-col items-center">
                  <p className="text-slate-400 font-bold text-xs uppercase mb-2">Monthly Units Needed</p>
                  <span className="text-5xl font-black text-slate-800 tracking-tight">{analytics.unitsNeeded}</span>
                  <p className="text-slate-500 text-xs mt-2 font-medium">To hit ${target} profit</p>
                </div>

                <div className="p-6 border-2 border-slate-100 rounded-2xl bg-white flex flex-col items-center">
                  <p className="text-slate-400 font-bold text-xs uppercase mb-2">Daily Sales Target</p>
                  <span className="text-5xl font-black text-indigo-600 tracking-tight">{analytics.dailyUnits}</span>
                  <p className="text-slate-500 text-xs mt-2 font-medium">Sales per day</p>
                </div>
              </div>

              {/* Revenue Snapshot */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex justify-between items-center px-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-600">
                    <Briefcase size={20} />
                  </div>
                  <span className="text-sm font-bold text-slate-600 uppercase">Estimated Monthly Revenue</span>
                </div>
                <span className="text-2xl font-black text-slate-800">${analytics.totalRevenue.toLocaleString()}</span>
              </div>

              {/* Action Plan */}
              <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-3xl relative">
                <h3 className="text-emerald-900 font-bold mb-3 flex items-center gap-2 text-lg">
                  <CheckCircle2 size={20} className="text-emerald-600" /> Strategic Execution Plan
                </h3>
                <p className="text-emerald-800 leading-relaxed font-medium text-sm italic">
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