import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { WorkoutTracker } from './components/WorkoutTracker';
import { NutritionTracker } from './components/NutritionTracker';
import { Onboarding } from './components/Onboarding';
import { NavigationTab, UserProfile } from './types';
import { User, Settings, LogOut } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>(NavigationTab.DASHBOARD);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Load profile from local storage on mount (simulating persistence)
  useEffect(() => {
    const saved = localStorage.getItem('fittrack_profile');
    if (saved) {
      setUserProfile(JSON.parse(saved));
    }
  }, []);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('fittrack_profile', JSON.stringify(profile));
  };

  const handleLogout = () => {
    localStorage.removeItem('fittrack_profile');
    setUserProfile(null);
  };

  if (!userProfile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case NavigationTab.DASHBOARD:
        return <Dashboard user={userProfile} />;
      case NavigationTab.WORKOUTS:
        return <WorkoutTracker user={userProfile} />;
      case NavigationTab.NUTRITION:
        return <NutritionTracker />;
      case NavigationTab.PROFILE:
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center mb-8">
              <div className="w-24 h-24 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
                 {userProfile.name.charAt(0)}
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{userProfile.name}</h2>
              <p className="text-slate-500 capitalize">{userProfile.goal.replace('_', ' ')} • {userProfile.activityLevel.replace('_', ' ')}</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
               <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                 <User className="w-5 h-5 text-slate-400" />
                 <span className="font-medium text-slate-700">Personal Details</span>
               </div>
               <div className="p-6 grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase">Age</label>
                    <p className="text-slate-900 font-medium">{userProfile.age}</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase">Weight</label>
                    <p className="text-slate-900 font-medium">{userProfile.weight} kg</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase">Height</label>
                    <p className="text-slate-900 font-medium">{userProfile.height} cm</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase">Gender</label>
                    <p className="text-slate-900 font-medium capitalize">{userProfile.gender}</p>
                  </div>
               </div>
            </div>

             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
               <button className="w-full p-4 border-b border-slate-100 flex items-center gap-3 hover:bg-slate-50 transition-colors text-left">
                 <Settings className="w-5 h-5 text-slate-400" />
                 <span className="font-medium text-slate-700">App Settings</span>
               </button>
               <button 
                onClick={handleLogout}
                className="w-full p-4 flex items-center gap-3 hover:bg-red-50 transition-colors text-left text-red-600"
               >
                 <LogOut className="w-5 h-5" />
                 <span className="font-medium">Sign Out</span>
               </button>
            </div>
          </div>
        );
      default:
        return <Dashboard user={userProfile} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;