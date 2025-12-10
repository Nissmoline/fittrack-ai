<div align="center">
  <img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# FitTrack AI

An AI-powered fitness coach that personalizes workouts, tracks nutrition, and keeps your goals front and center with a clean, dashboard-style UI.

**AI Studio app:** https://ai.studio/apps/drive/1CiTqSU_nBnFCr0ahzSa7UUJWN7-716QO

## Highlights
- Personal onboarding that captures name, age, body stats, activity level, and goal, then persists to localStorage.
- AI coach insights (Gemini 2.5 Flash) that summarize your recent activity in two motivating sentences.
- Workout generator: describe your preferences and get a structured session (exercises, sets/reps/weights, notes) you can review and run.
- Nutrition analyzer: type any meal and get calorie/macro estimates plus a macros pie chart and running daily total.
- Hydration tracker with quick-add buttons and progress toward a daily goal.
- Dashboard with calories, steps, active minutes, and weekly charts (Recharts) for activity and calories.
- Profile view with stored stats and a one-click sign out that clears your local profile.

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS via CDN for styling
- Recharts for data viz, lucide-react for icons
- Google Gemini 2.5 Flash via `@google/genai`

## Requirements
- Node.js 18+ and npm

## Setup & Local Run
1. Install dependencies: `npm install`
2. Add your Gemini key to `.env.local`:
   ```
   API_KEY=your_gemini_api_key
   ```
   (Keep the name `API_KEY` to match `services/geminiService.ts`, or update the code/env consistently if you prefer another name.)
3. Start dev server: `npm run dev`
4. Open the printed local URL (typically `http://localhost:5173`).

## How to Use
- **Onboarding:** Complete the three-step flow (About You > Body Stats > Goal). Your profile is saved locally.
- **Dashboard:** Review AI insight, quick stats, and weekly charts for activity and calories.
- **Workouts:** Enter preferences (e.g., "30 min HIIT" or "Push day"), click **Generate Plan**, then inspect exercises/sets and start the session.
- **Nutrition:** Describe a meal to log it; see calories/macros, remove items, and watch the macros pie update.
- **Hydration:** Use +250ml / +500ml buttons to move toward your goal.
- **Profile:** Review your stored details; **Sign Out** clears the saved profile and restarts onboarding.

## Notes & Troubleshooting
- Missing or invalid API key > AI features will fail; ensure `.env.local` has `API_KEY` set.
- Quota/latency on Gemini can delay responses; retry if an insight or plan fails.
- All profile data is stored in `localStorage`; clearing it removes your onboarding progress.

## Project Structure
- `App.tsx` — navigation and view switching
- `components/` — `Onboarding`, `Dashboard`, `WorkoutTracker`, `NutritionTracker`, shared layout
- `services/geminiService.ts` — Gemini calls and JSON schema responses
- `types.ts` — shared TypeScript types
- `index.html` — Tailwind CDN + font imports
