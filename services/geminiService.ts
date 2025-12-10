import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, WorkoutSession, NutritionItem } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateWorkoutPlan = async (
  profile: UserProfile,
  preferences: string
): Promise<WorkoutSession> => {
  const ai = getClient();
  
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING, description: "A creative name for the workout session" },
      exercises: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Name of the exercise" },
            type: { type: Type.STRING, enum: ['cardio', 'strength', 'flexibility'] },
            sets: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  reps: { type: Type.INTEGER },
                  weight: { type: Type.NUMBER, description: "Recommended weight in kg (0 if bodyweight)" },
                  duration: { type: Type.INTEGER, description: "Duration in seconds if applicable" }
                }
              }
            },
            notes: { type: Type.STRING, description: "Form tips or instructions" }
          }
        }
      }
    },
    required: ["name", "exercises"]
  };

  const prompt = `
    Create a workout session for a user with the following profile:
    Age: ${profile.age}, Gender: ${profile.gender}, Goal: ${profile.goal}, Activity Level: ${profile.activityLevel}.
    User preferences/request: "${preferences}".
    Provide a list of exercises with recommended sets, reps, and weights.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const json = JSON.parse(response.text || "{}");
    
    return {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      completed: false,
      ...json
    };
  } catch (error) {
    console.error("Gemini Workout Error:", error);
    throw new Error("Failed to generate workout plan.");
  }
};

export const analyzeNutrition = async (description: string): Promise<NutritionItem[]> => {
  const ai = getClient();

  const schema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        calories: { type: Type.NUMBER },
        protein: { type: Type.NUMBER, description: "Protein in grams" },
        carbs: { type: Type.NUMBER, description: "Carbs in grams" },
        fat: { type: Type.NUMBER, description: "Fat in grams" }
      },
      required: ["name", "calories", "protein", "carbs", "fat"]
    }
  };

  const prompt = `
    Analyze the following food/meal description and break it down into items with estimated nutritional values:
    "${description}"
    Be realistic with portion sizes if not specified.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Nutrition Error:", error);
    throw new Error("Failed to analyze nutrition.");
  }
};

export const getAIInsight = async (profile: UserProfile, recentStats: string): Promise<string> => {
  const ai = getClient();
  const prompt = `
    You are a fitness coach. Give a short, motivating, 2-sentence insight based on this user:
    Goal: ${profile.goal}.
    Recent Activity context: ${recentStats}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return response.text || "Keep pushing towards your goals!";
  } catch (error) {
    return "Stay consistent and trust the process!";
  }
};