import { generate } from  "../src/llm.js";

try{
  const testOutput = await generate("What is a human?");
  console.log(testOutput);
}catch(err){
  console.log("Report generation failed. Please try again.");
}
