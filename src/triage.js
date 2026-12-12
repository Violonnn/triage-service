import { generate } from "./llm.js";
import { parseModelOutput } from "./parse.js";

function buildPrompt(text){
  const prompt = `
  The user's report is --- ${text} ---

  Your job is to analyze the user's report; No guessing. and return it into a valid JSON format without Markdown fences or explanations output with this field:
  {
    type: (incident type),
    severity: (incident severity),
    location: [array of strings location],
    needsImmediateRescue: boolean
  }

  [choose one]
  type = [
    "fire",
    "flood",
    "landslide",
    "road_crash",
    "earthquake",
    "other"
  ]; 

  [choose one, depending on the severity and description of the user which includes a severe threat to life or destruction to environment]
  severity = [
    "low",
    "moderate",
    "high",
    "severe"
  ];

  low = if it does not pose threat to life, to conveinence and public disturbance
  moderate = if it causes public disturbance and may disrupt convenience
  high = if it may possibly escalate threat to life, to the environment, convienence, locals, and public disturbance
  severe = it requires absolute/immediate attention and can pose threat to life and destruction to environment, disturbance and inconvenience to the locals

  location = ["User's location in array string format"] e.g. location: ["Near the lakes of slovakia"]
  needsImmediateRescue = [Either true or false boolean, depending on the description of the user which includes an actual threat to life and need immediate assistance]
  `
  return prompt;
}

export async function triage(text){
  let lastError;

  for(let i = 0; i < 3; i++){
    try{

      let prompt = buildPrompt(text);
      console.log("Generating response...");
      let raw = await generate(prompt);
      console.log("Parsing the response...");
      let parsedResult = parseModelOutput(raw);

      return parsedResult;

    }catch(err){
      lastError = err;
      console.log(`Attempt [${i+1}]: `, err.message);
    }

  }
    throw new Error (`All 3 attempts failed.`);
}
