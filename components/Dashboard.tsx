import React, { useEffect, useState } from 'react';
import { UserProfile, DailyStats } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Flame, Footprints, Timer, TrendingUp, Zap } from 'lucide-react';
import { getAIInsight } from '../services/geminiService';

interface DashboardProps {
  user: UserProfile;
}

const mockData = [
  { name: 'Mon', steps: 4000, calories: 1800, active: 30 },
  { name: 'Tue', steps: 7500, calories: 2200, active: 45 },
  { name: 'Wed', steps: 5000, calories: 1950, active: 35 },
  { name: 'Thu', steps: 9000, calories: 2600, active: 60 },
  { name: 'Fri', steps: 6500, calories: 2100, active: 40 },
  { name: 'Sat', steps: 12000, calories: 3100, active: 90 },
  { name: 'Sun', steps: 3000, calories: 1600, active: 20 },
];

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [insight, setInsight] = useState<string>('Generating your daily insight...');

  useEffect(() => {
    // Simulate fetching insight on mount
    const fetchInsight = async () => {
      try {
        const text = await getAIInsight(user, "User has been consistent with cardio but missed strength training.");
        setInsight(text);
      } catch (e) {
        setInsight("Consistency is key to results!");
      }
    };
    fetchInsight();
  }, [user]);

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Hello, {user.name} 👋</h2>
        <p className="text-slate-500 mt-1">Here is your daily activity summary.</p>
      </header>

      {/* AI Insight Card */}
      <div className="bg-indigo-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Zap className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2 text-indigo-300">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">AI Coach Insight</span>
          </div>
          <p className="text-lg font-medium leading-relaxed">"{insight}"</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium">Calories Burned</p>
            <p className="text-2xl font-bold text-slate-900">2,100 <span className="text-sm font-normal text-slate-400">kcal</span></p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
            <Footprints className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium">Steps Taken</p>
            <p className="text-2xl font-bold text-slate-900">8,432 <span className="text-sm font-normal text-slate-400">steps</span></p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-xl text-green-600">
            <Timer className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium">Active Minutes</p>
            <p className="text-2xl font-bold text-slate-900">45 <span className="text-sm font-normal text-slate-400">mins</span></p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Activity Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData}>
                <defs>
                  <linearGradient id="colorSteps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="steps" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorSteps)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Calories Burned</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="calories" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};