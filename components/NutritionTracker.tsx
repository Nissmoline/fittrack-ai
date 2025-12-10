import React, { useState } from 'react';
import { NutritionItem } from '../types';
import { analyzeNutrition } from '../services/geminiService';
import { Search, Plus, Trash2, Droplets, PieChart as PieIcon, Loader2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export const NutritionTracker: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [todayLog, setTodayLog] = useState<NutritionItem[]>([]);
  const [water, setWater] = useState(1200); // ml

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    try {
      const items = await analyzeNutrition(input);
      setTodayLog([...todayLog, ...items]);
      setInput('');
    } catch (error) {
      alert("Could not analyze food.");
    } finally {
      setLoading(false);
    }
  };

  const removeItem = (index: number) => {
    setTodayLog(todayLog.filter((_, i) => i !== index));
  };

  const totals = todayLog.reduce((acc, item) => ({
    calories: acc.calories + item.calories,
    protein: acc.protein + item.protein,
    carbs: acc.carbs + item.carbs,
    fat: acc.fat + item.fat
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

  const macroData = [
    { name: 'Protein', value: totals.protein, color: '#8b5cf6' },
    { name: 'Carbs', value: totals.carbs, color: '#f97316' },
    { name: 'Fat', value: totals.fat, color: '#10b981' },
  ].filter(d => d.value > 0);

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Nutrition</h2>
        <p className="text-slate-500 mt-1">Track calories and macros effortlessly with AI.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Tracker */}
        <div className="lg:col-span-2 space-y-6">
          {/* Input Area */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <form onSubmit={handleAnalyze} className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your meal (e.g., 'Oatmeal with blueberries and a coffee')..."
                className="w-full pl-5 pr-32 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              />
              <button
                type="submit"
                disabled={loading || !input}
                className="absolute right-2 top-2 bottom-2 bg-indigo-600 text-white px-6 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Log'}
              </button>
            </form>
          </div>

          {/* Log List */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
             <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
               <h3 className="font-semibold text-slate-700">Today's Log</h3>
               <span className="text-sm font-medium text-slate-500">{totals.calories} kcal total</span>
             </div>
             <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
               {todayLog.length === 0 ? (
                 <div className="p-12 text-center text-slate-400">
                   <Search className="w-12 h-12 mx-auto mb-3 opacity-20" />
                   <p>No food logged yet today.</p>
                 </div>
               ) : (
                 todayLog.map((item, idx) => (
                   <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                     <div>
                       <p className="font-medium text-slate-900">{item.name}</p>
                       <p className="text-xs text-slate-500 mt-0.5">
                         P: {item.protein}g • C: {item.carbs}g • F: {item.fat}g
                       </p>
                     </div>
                     <div className="flex items-center gap-4">
                       <span className="font-bold text-slate-700">{item.calories} kcal</span>
                       <button 
                        onClick={() => removeItem(idx)}
                        className="text-slate-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-all"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                     </div>
                   </div>
                 ))
               )}
             </div>
          </div>
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          {/* Water Tracker */}
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-6 rounded-2xl text-white shadow-lg">
             <div className="flex justify-between items-start mb-6">
               <div>
                  <h3 className="font-semibold opacity-90">Hydration</h3>
                  <p className="text-xs opacity-75">Daily Goal: 2500ml</p>
               </div>
               <Droplets className="w-6 h-6 opacity-80" />
             </div>
             <div className="flex items-end gap-2 mb-4">
                <span className="text-4xl font-bold">{water}</span>
                <span className="text-lg opacity-80 mb-1">ml</span>
             </div>
             <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden mb-6">
               <div 
                 className="bg-white h-full rounded-full transition-all duration-500" 
                 style={{ width: `${Math.min((water / 2500) * 100, 100)}%` }}
               />
             </div>
             <div className="flex gap-2">
               <button onClick={() => setWater(w => w + 250)} className="flex-1 bg-white/20 hover:bg-white/30 py-2 rounded-lg text-sm font-medium transition-colors">+250ml</button>
               <button onClick={() => setWater(w => w + 500)} className="flex-1 bg-white/20 hover:bg-white/30 py-2 rounded-lg text-sm font-medium transition-colors">+500ml</button>
             </div>
          </div>

          {/* Macros Chart */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
             <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
               <PieIcon className="w-4 h-4 text-slate-400" /> Macros
             </h3>
             <div className="h-48 relative">
               {macroData.length > 0 ? (
                 <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={macroData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {macroData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend iconType="circle" wrapperStyle={{fontSize: '12px'}} />
                  </PieChart>
                </ResponsiveContainer>
               ) : (
                 <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400">
                   Log food to see breakdown
                 </div>
               )}
             </div>
             {macroData.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                  {macroData.map((d) => (
                    <div key={d.name} className="bg-slate-50 p-2 rounded-lg">
                      <p className="text-xs text-slate-500">{d.name}</p>
                      <p className="font-bold text-slate-800" style={{color: d.color}}>{d.value}g</p>
                    </div>
                  ))}
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};