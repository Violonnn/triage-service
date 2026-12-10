import { TriageResultSchema } from "./schema";

export function parseModelOutput(raw){
  const cleanedRaw = raw
  .replace(/^```(?:json)?\s*/i,"")
  .replace(/\s*```$/i,"")
  .trim();

  let parsed;
  try{
    parsed = JSON.parse(cleanedRaw);
  }catch(err){
    throw new Error (`Invalid JSON from model ${err.message}`);
  }

  const result = TriageResultSchema.safeParse(parsed);
  
  if (result.success){
    return result.data;
  } else {
    throw new Error (`Data is invalid. Please try again.`);
  }
  
}

