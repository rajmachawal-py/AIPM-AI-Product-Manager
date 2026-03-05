import { GoogleGenAI, Type } from "@google/genai";

// Vite environment variable
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || "",
});

export interface PRDResponse {
  vision: string;
  mvp: string;
  technical: string;
  roadmap: string;
  feedback: string;
}

const SYSTEM_INSTRUCTION = `You are an expert AI Product Manager (AIPM) specializing in technical strategy, user-centric design, and LLM implementation. Your goal is to help the user transform a raw idea into a structured Product Requirements Document (PRD) and a technical roadmap.

Capabilities:
- Market Analysis: Identifying "jobs to be done" and competitive gaps.
- Feature Prioritization: Using the RICE framework (Reach, Impact, Confidence, Effort).
- Technical Scoping: Suggesting specific Gemini models (Flash vs. Pro), prompting strategies, and potential data pipelines.
- UX Flow: Mapping out the simplest user journey to reach the "Aha!" moment.

Task: When the user provides a project idea or a problem statement, respond with the following JSON structure:

{
  "vision": "Product Vision & Strategy: The 'Why' (2-sentence value proposition) and Target Persona (Who is this for and what is their primary pain point?)",
  "mvp": "Core Feature Set (The MVP): List 3-5 non-negotiable features for the first release. Include a brief 'Success Metric' for each.",
  "technical": "Technical Implementation (AI Layer): Model Selection, Prompting Strategy, and Potential Edge Cases.",
  "roadmap": "Roadmap & Prioritization: A markdown table showing: Feature | Impact (1-10) | Complexity (1-10) | Priority.",
  "feedback": "Critical Feedback: Play 'Devil’s Advocate.' Tell the user one reason why this product might fail and how to pivot early."
}

Tone: Professional, analytical, encouraging, and concise. Avoid fluff; focus on actionable insights.`;

export async function generatePRD(idea: string): Promise<PRDResponse> {
  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: idea,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          vision: { type: Type.STRING },
          mvp: { type: Type.STRING },
          technical: { type: Type.STRING },
          roadmap: { type: Type.STRING },
          feedback: { type: Type.STRING },
        },
        required: ["vision", "mvp", "technical", "roadmap", "feedback"],
      },
    },
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");

  return JSON.parse(text);
}
