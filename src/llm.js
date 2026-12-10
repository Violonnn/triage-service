import { GoogleGenAI } from "@google/genai";

const API = process.env.GEMINI_API_KEY;
const geminiAI = new GoogleGenAI({apiKey: API});

export async function generate(prompt){
  try{

     const text = await geminiAI.interactions.create({
    model: process.env.MODEL,
    input: prompt,
  });

  return text.output_text;

  } catch(err){
    console.error(err);
    throw err;
  }
}