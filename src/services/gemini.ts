import { GoogleGenerativeAI } from "@google/generative-ai";

// Vite environment variable
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(apiKey || "");

export interface PRDResponse {
  vision: string;
  mvp: string;
  technical: string;
  roadmap: string;
  feedback: string;
}

const SYSTEM_INSTRUCTION = `You are an expert AI Product Manager (AIPM) specializing in technical strategy, user-centric design, and LLM implementation.

When the user provides a project idea, return a JSON object with:

vision
mvp
technical
roadmap
feedback

Tone: Professional, analytical, concise, and actionable.`;


export async function generatePRD(idea: string): Promise<PRDResponse> {

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash"
  });

  const prompt = `
${SYSTEM_INSTRUCTION}

Project Idea:
${idea}

Respond ONLY in JSON format like:

{
 "vision": "...",
 "mvp": "...",
 "technical": "...",
 "roadmap": "...",
 "feedback": "..."
}
`;

  const result = await model.generateContent(prompt);

  const text = result.response.text();

  if (!text) {
    throw new Error("No response from Gemini");
  }

  return JSON.parse(text);
}
