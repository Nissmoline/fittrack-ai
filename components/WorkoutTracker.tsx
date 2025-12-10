import React, { useState } from 'react';
import { UserProfile, WorkoutSession } from '../types';
import { generateWorkoutPlan } from '../services/geminiService';
import { Dumbbell, Play, Plus, CheckCircle2, Loader2, Calendar } from 'lucide-react';

interface WorkoutTrackerProps {
  user: UserProfile;
}

export const WorkoutTracker: React.FC<WorkoutTrackerProps> = ({ user }) => {
  const [loading, setLoading] = useState(false);
  const [preferences, setPreferences] = useState('');
  const [workouts, setWorkouts] = useState<WorkoutSession[]>([]);
  const [activeWorkout, setActiveWorkout] = useState<WorkoutSession | null>(null);

  const handleGenerate = async () => {
    if (!preferences.trim()) return;
    setLoading(true);
    try {
      const workout = await generateWorkoutPlan(user, preferences);
      setWorkouts([workout, ...workouts]);
      setActiveWorkout(workout);
      setPreferences('');
    } catch (error) {
      console.error(error);
      alert('Failed to generate workout. Check API key.');
    } finally {
      setLoading(false);
    }
  };

  const toggleComplete = (exerciseIndex: number, setIndex: number) => {
    // In a real app, you'd update specific set state
    console.log(`Toggled set ${setIndex} of exercise ${exerciseIndex}`);
  };

  return (
    <div className="h-full flex flex-col space-y-6">
       <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Workouts</h2>
          <p className="text-slate-500 mt-1">Generate AI-powered plans tailored to you.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Generator Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="bg-indigo-100 p-2 rounded-lg text-indigo-600"><Plus className="w-4 h-4" /></span>
              New Workout
            </h3>
            <textarea
              value={preferences}
              onChange={(e) => setPreferences(e.target.value)}
              placeholder="E.g., 30 min HIIT cardio, or Chest and Triceps focus..."
              className="w-full h-32 p-3 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none bg-slate-50 mb-4"
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !preferences}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 transition-all"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Dumbbell className="w-5 h-5" />}
              {loading ? 'Designing Plan...' : 'Generate Plan'}
            </button>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider pl-2">History</h4>
            {workouts.length === 0 && (
              <div className="text-center p-8 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
                No workouts yet
              </div>
            )}
            {workouts.map((w) => (
              <div 
                key={w.id} 
                onClick={() => setActiveWorkout(w)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  activeWorkout?.id === w.id 
                    ? 'bg-white border-indigo-500 shadow-md ring-1 ring-indigo-500' 
                    : 'bg-white border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h5 className="font-semibold text-slate-900">{w.name}</h5>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(w.date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                   {w.exercises.slice(0, 3).map((e, i) => (
                     <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                       {e.type}
                     </span>
                   ))}
                   {w.exercises.length > 3 && <span className="text-xs text-slate-400 px-1">+{w.exercises.length - 3}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workout Detail View */}
        <div className="lg:col-span-2">
          {activeWorkout ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{activeWorkout.name}</h3>
                  <p className="text-slate-500 text-sm mt-1">{activeWorkout.exercises.length} Exercises • Estimated 45 mins</p>
                </div>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors">
                  <Play className="w-4 h-4 fill-current" /> Start
                </button>
              </div>
              
              <div className="divide-y divide-slate-100">
                {activeWorkout.exercises.map((exercise, idx) => (
                  <div key={idx} className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-lg font-bold text-slate-800">{exercise.name}</h4>
                        {exercise.notes && <p className="text-sm text-slate-500 mt-1 italic">{exercise.notes}</p>}
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded uppercase ${
                        exercise.type === 'cardio' ? 'bg-orange-100 text-orange-700' : 
                        exercise.type === 'strength' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        {exercise.type}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {exercise.sets.map((set, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-4 bg-slate-50 p-3 rounded-lg hover:bg-slate-100 transition-colors">
                          <span className="w-6 h-6 flex items-center justify-center bg-white text-slate-400 text-xs font-bold rounded-full border border-slate-200 shadow-sm">
                            {sIdx + 1}
                          </span>
                          <div className="flex-1 grid grid-cols-2 gap-4">
                             <div className="text-sm">
                               <span className="font-semibold text-slate-700">{set.reps}</span> <span className="text-slate-400">reps</span>
                             </div>
                             {set.weight ? (
                               <div className="text-sm">
                                  <span className="font-semibold text-slate-700">{set.weight}</span> <span className="text-slate-400">kg</span>
                               </div>
                             ) : set.duration ? (
                                <div className="text-sm">
                                  <span className="font-semibold text-slate-700">{set.duration}s</span> <span className="text-slate-400">duration</span>
                               </div>
                             ) : (
                               <div className="text-sm text-slate-400">Bodyweight</div>
                             )}
                          </div>
                          <button 
                            onClick={() => toggleComplete(idx, sIdx)}
                            className="text-slate-300 hover:text-green-500 transition-colors"
                          >
                            <CheckCircle2 className="w-6 h-6" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-96 flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <Dumbbell className="w-12 h-12 mb-4 opacity-50" />
              <p className="font-medium">Select or generate a workout to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};