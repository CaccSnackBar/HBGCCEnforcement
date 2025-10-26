import { GoogleGenAI, HarmCategory, HarmBlockThreshold } from "@google/genai";
import { 
  ENFORCEMENT_SYSTEM_PROMPT, 
  ENFORCEMENT_RESPONSE_SCHEMA, 
  APPEAL_SYSTEM_PROMPT, 
  APPEAL_RESPONSE_SCHEMA 
} from '../constants';
import type { DecisionResponse, AppealResponse } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const safetySettings = [
  { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
];

const fileToGenerativePart = async (file: File) => {
  const base64EncodedData = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  return {
    inlineData: { data: base64EncodedData, mimeType: file.type },
  };
};

const callGemini = async (model: string, systemPrompt: string, responseSchema: any, files: File[], context: string) => {
  const imageParts = await Promise.all(files.map(fileToGenerativePart));

  const contents = [
    {
      parts: [
        ...imageParts,
        { text: `\n\n--- USER CONTEXT ---\n${context || 'No additional context provided.'}` }
      ]
    }
  ];

  try {
    // FIX: Moved `safetySettings` into `config` and used `systemInstruction` for the system prompt, which was removed from the `contents` parts. This aligns with Gemini API guidelines.
    const result = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        safetySettings,
      },
    });

    const jsonString = result.text.trim();
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Gemini API call failed:", error);
    if (error instanceof Error && error.message.includes('JSON')) {
        throw new Error("The model returned an invalid JSON structure. Please try again.");
    }
    throw new Error("Failed to get a valid response from the AI model.");
  }
};

export const analyzeEvidence = async (files: File[], context: string): Promise<DecisionResponse> => {
  const model = 'gemini-2.5-pro';
  return callGemini(model, ENFORCEMENT_SYSTEM_PROMPT, ENFORCEMENT_RESPONSE_SCHEMA, files, context);
};

export const analyzeAppeal = async (files: File[], context: string): Promise<AppealResponse> => {
  const model = 'gemini-2.5-pro';
  return callGemini(model, APPEAL_SYSTEM_PROMPT, APPEAL_RESPONSE_SCHEMA, files, context);
};
