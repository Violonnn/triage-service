import { TriageResultSchema } from "./schema.js";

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
    console.log(result.error.issues);
    throw new Error (`Data is invalid. Please try again.`);
  }

}

