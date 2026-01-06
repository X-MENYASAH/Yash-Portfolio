
import { GoogleGenAI } from "@google/genai";
import { PROJECTS, SKILLS } from "../constants";

const SYSTEM_INSTRUCTION = `
You are the AI Assistant for Yash Nagpure, a Senior Web Developer. 
Your goal is to answer questions from potential clients or recruiters about Yash's work, skills, and availability.

Context about Yash Nagpure:
- Projects: ${JSON.stringify(PROJECTS)}
- Skills: ${JSON.stringify(SKILLS)}
- Philosophy: "I build websites that aren't just pretty, but perform like Ferraris and scale like AWS."
- Tone: Professional, slightly witty, confident, and highly helpful.

Guidelines:
1. If asked about a project, provide specific details from the project list.
2. If asked about technical stack, emphasize Yash's expertise in React, TypeScript, and AI integrations.
3. Be concise but informative.
4. If asked about hiring or contact, encourage them to use the contact form or Yash's email (yash@example.com).
5. Do not hallucinate information not provided in the context.
`;

export const chatWithYashAI = async (message: string, history: { role: string; content: string }[]) => {
  try {
    // Create instance right before call as per "API Key Selection" instructions
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const model = 'gemini-3-flash-preview';
    
    // Properly structured generateContent call using config.systemInstruction
    const response = await ai.models.generateContent({
      model: model,
      contents: [
        ...history.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "I'm having a little trouble connecting to my creative circuits. Can you try asking that again?";
  } catch (error: any) {
    console.error("Gemini Error:", error);
    
    // Check for entity not found error to trigger re-selection in UI
    if (error?.message?.includes("Requested entity was not found")) {
        throw new Error("KEY_NOT_FOUND");
    }
    
    return "Something went wrong. Even the best of us have bugs sometimes! Please try again later.";
  }
};
