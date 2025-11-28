import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedItinerary } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to avoid immediate crash, though strict requirement says env is present.
const ai = new GoogleGenAI({ apiKey });

export const generateTripItinerary = async (
  destination: string,
  days: number,
  budget: string
): Promise<GeneratedItinerary> => {
  if (!destination) throw new Error("Destination is required");

  const prompt = `Create a travel itinerary for ${days} days in ${destination}, India. The budget is ${budget}.
  Focus on local culture, food, and key sightseeing spots.
  Return the response in strictly valid JSON format matching the schema.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          destination: { type: Type.STRING },
          overview: { type: Type.STRING },
          itinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.INTEGER },
                title: { type: Type.STRING },
                activities: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                meals: { type: Type.STRING }
              },
              required: ["day", "title", "activities", "meals"]
            }
          }
        },
        required: ["destination", "overview", "itinerary"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as GeneratedItinerary;
};

export const getTravelTip = async (): Promise<string> => {
   const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Give me one short, unique, and useful travel tip for traveling in India. Keep it under 30 words.",
   });
   return response.text || "Always carry cash for small vendors in remote areas.";
}
