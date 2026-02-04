
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const getCandidateInsight = async (candidateName: string, position: string, notes: string) => {
  if (!apiKey) return "AI Insights unavailable (API key missing).";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a professional HR assessment for ${candidateName} who applied for the ${position} role. Background notes: ${notes}. Keep it concise and professional.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI insights.";
  }
};

export const generateOfferLetterTemplate = async (candidateName: string, position: string) => {
  if (!apiKey) return "Standard offer letter template.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a highly professional, welcoming offer letter body for ${candidateName} as a ${position} at Ranjit Shah Infotech. Use formal startup tone.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating offer letter.";
  }
};
