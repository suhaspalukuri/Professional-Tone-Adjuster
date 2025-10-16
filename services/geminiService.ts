// Fix: Implemented Gemini API service functions to rewrite and detect text tone.
import { GoogleGenAI } from "@google/genai";

// As per guidelines, the API key is sourced from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// As per guidelines, 'gemini-2.5-flash' is selected for basic text tasks.
const model = 'gemini-2.5-flash';

/**
 * Rewrites the given text to match the specified tone and context using the Gemini API.
 * @param text The original text to rewrite.
 * @param tone The desired tone for the rewritten text.
 * @param role The persona the AI should adopt.
 * @param audience The target audience for the message.
 * @param length The desired length of the output.
 * @returns A promise that resolves to the rewritten text.
 */
export const rewriteText = async (text: string, tone: string, role: string, audience: string, length: string): Promise<string> => {
  if (!text.trim()) {
    return '';
  }

  const prompt = `Act as ${role}. Your task is to rewrite the following text for an audience of ${audience}.
The desired tone is ${tone}.
The desired length is: ${length}.
Keep the core meaning of the text the same.
Only return the rewritten text, without any additional explanation, formatting, or introductory phrases.

Original text:
"""
${text}
"""`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    // As per guidelines, the 'text' property directly provides the string output.
    return response.text.trim();
  } catch (error) {
    console.error("Error rewriting text:", error);
    if (error instanceof Error) {
        return `Error: Could not rewrite text. ${error.message}`;
    }
    return "Error: An unknown error occurred while rewriting text.";
  }
};

/**
 * Detects the primary tone of the given text using the Gemini API.
 * @param text The text to analyze.
 * @returns A promise that resolves to the detected tone as a short string.
 */
export const detectTone = async (text: string): Promise<string> => {
  // Avoid running detection on very short strings to save API calls and get meaningful results.
  if (text.trim().length < 20) {
    return '';
  }

  const prompt = `Analyze the tone of the following text. Describe the primary tone in one or two words (e.g., "Formal", "Humorous", "Sarcastic", "Enthusiastic"). Do not add any extra formatting or explanations.\n\nText:\n"""\n${text}\n"""`;

  try {
    const response = await ai.models.generateContent({
        model,
        contents: prompt,
    });
    // As per guidelines, the 'text' property directly provides the string output.
    return response.text.trim();
  } catch (error) {
    console.error("Error detecting tone:", error);
    // Fail silently for tone detection to not interrupt user experience.
    return '';
  }
};
