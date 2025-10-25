import { GoogleGenAI, HarmCategory, HarmBlockThreshold } from "@google/genai";
import { SYSTEM_PROMPT, RESPONSE_SCHEMA } from '../constants';
import type { DecisionResponse } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_NONE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_NONE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_NONE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_NONE,
  },
];

const fileToGenerativePart = async (file: File) => {
  const base64EncodedData = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  return {
    inlineData: {
      data: base64EncodedData,
      mimeType: file.type,
    },
  };
};

export const analyzeEvidence = async (files: File[], context: string): Promise<DecisionResponse> => {
  const model = 'gemini-2.5-pro';
  
  const imageParts = await Promise.all(files.map(fileToGenerativePart));

  const contents = [
    {
      parts: [
        { text: SYSTEM_PROMPT },
        ...imageParts,
        { text: `\n\n--- USER CONTEXT ---\n${context || 'No additional context provided.'}` }
      ]
    }
  ];

  try {
    const result = await ai.models.generateContent({
      model: model,
      contents: contents,
      safetySettings: safetySettings,
      config: {
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
      },
    });

    const jsonString = result.text.trim();
    const parsed = JSON.parse(jsonString) as DecisionResponse;
    return parsed;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    if (error instanceof Error && error.message.includes('JSON')) {
        throw new Error("The model returned an invalid JSON structure. Please try again.");
    }
    throw new Error("Failed to get a valid response from the AI model.");
  }
};