import { GoogleGenAI } from "@google/genai";

const geminiAI = new GoogleGenAI({apiKey: GEMINI_API_KEY});

export async function generate(prompt){
  const text = await geminiAI.interactions.create({
    model: process.env.MODEL,
    input: prompt,
  });
  return text.output_text;
}