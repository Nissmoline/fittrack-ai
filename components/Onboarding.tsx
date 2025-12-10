import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ChevronRight, Activity, Target, User } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    name: '',
    age: 25,
    weight: 70,
    height: 175,
    gender: 'male',
    activityLevel: 'moderately_active',
    goal: 'build_muscle'
  });

  const nextStep = () => setStep(s => s + 1);

  const handleSubmit = () => {
    onComplete(formData as UserProfile);
  };

  const update = (key: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl border border-slate-100">
        <div className="mb-8 flex justify-center">
          <div className="flex gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-1.5 w-8 rounded-full transition-all duration-300 ${step >= i ? 'bg-indigo-600' : 'bg-slate-200'}`} />
            ))}
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">About You</h2>
              <p className="text-slate-500">Let's get to know you better to personalize your plans.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={e => update('name', e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" 
                  placeholder="Your Name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
                   <input type="number" value={formData.age} onChange={e => update('age', parseInt(e.target.value))} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
                   <select value={formData.gender} onChange={e => update('gender', e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                     <option value="male">Male</option>
                     <option value="female">Female</option>
                     <option value="other">Other</option>
                   </select>
                </div>
              </div>
            </div>
            
            <button onClick={nextStep} disabled={!formData.name} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50">
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center">
               <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Activity className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Body Stats</h2>
              <p className="text-slate-500">This helps us calculate calorie needs accurately.</p>
            </div>

             <div className="space-y-4">
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
                   <input type="number" value={formData.weight} onChange={e => update('weight', parseFloat(e.target.value))} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Height (cm)</label>
                   <input type="number" value={formData.height} onChange={e => update('height', parseFloat(e.target.value))} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Activity Level</label>
                   <select value={formData.activityLevel} onChange={e => update('activityLevel', e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                     <option value="sedentary">Sedentary (Office job)</option>
                     <option value="lightly_active">Light Active (1-3 days/week)</option>
                     <option value="moderately_active">Moderately Active (3-5 days/week)</option>
                     <option value="very_active">Very Active (6-7 days/week)</option>
                   </select>
                </div>
             </div>

             <button onClick={nextStep} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors">
              Continue
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fadeIn">
             <div className="text-center">
               <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Your Goal</h2>
              <p className="text-slate-500">What are you aiming for?</p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {[
                { id: 'lose_weight', label: 'Lose Weight', desc: 'Burn fat and get lean' },
                { id: 'build_muscle', label: 'Build Muscle', desc: 'Gain strength and size' },
                { id: 'maintain', label: 'Maintain', desc: 'Stay healthy and active' },
                { id: 'improve_endurance', label: 'Improve Endurance', desc: 'Run further, last longer' }
              ].map((option) => (
                <button
                  key={option.id}
                  onClick={() => update('goal', option.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    formData.goal === option.id 
                      ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' 
                      : 'border-slate-100 hover:border-slate-300'
                  }`}
                >
                  <p className={`font-bold ${formData.goal === option.id ? 'text-indigo-900' : 'text-slate-700'}`}>{option.label}</p>
                  <p className="text-sm text-slate-500">{option.desc}</p>
                </button>
              ))}
            </div>

            <button onClick={handleSubmit} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
              Get Started <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};