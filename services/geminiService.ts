import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeMovie = async (movieTitle: string, context: string): Promise<string> => {
  try {
    const prompt = `
      Act as a futuristic film historian from the year 2150.
      Analyze the movie "${movieTitle}".
      Context provided: ${context}.
      
      Provide a "Declassified Archive" report containing:
      1. A philosophical breakdown of the technology shown in the film.
      2. Its cultural impact on the timeline of human evolution.
      3. A "Truth Rating" of how accurate its predictions were compared to our current 2150 reality.
      
      Format the output as a raw system log or data stream entry. Keep it under 200 words. Use technical, sci-fi jargon but remain readable.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "System Error: Data corrupted. Unable to retrieve archive.";
  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    return "System Failure: Connection to Archive Database timed out.";
  }
};