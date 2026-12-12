import { describe, it, expect} from "vitest"; 
import { parseModelOutput } from "../src/parse.js";

describe("parseModelOutput", () => {
  //Should return a valid JSON Object

  it("Should return a valid JSON Object",() =>{
    const raw = JSON.stringify({
      "type": "fire",
      "severity": "high",
      "location": ["Naa diri sa amo"],
      "needsImmediateRescue": false
    });

    const result = parseModelOutput(raw);

    expect(result).toEqual({
      "type": "fire",
      "severity": "high",
      "location": ["Naa diri sa amo"],
      "needsImmediateRescue": false
    });
  })

 //JSON wrapped in ```json fences should still work
  it("Should parse JSON wrapped in fences",()=>{
    const raw = `\`\`\`json
    {
      "type": "fire",
      "severity": "high",
      "location": ["Naa diri sa amo"],
      "needsImmediateRescue": false
    }
    \`\`\``;

    const result = parseModelOutput(raw);

    expect(result).toEqual({
      "type": "fire",
      "severity": "high",
      "location": ["Naa diri sa amo"],
      "needsImmediateRescue": false
    });
  })


  it("Should throw plain text with no JSON format",()=>{
    const raw = "Naay baha diri sa amo karon ra gyud need namog tabang";

    expect(() => parseModelOutput(raw)).toThrow();
  })


  it("Should throw disallowed field in severity",() =>{
    const raw = JSON.stringify({
      "type": "fire",
      "severity": "grabe",
      "location": ["Naa diri sa amo"],
      "needsImmediateRescue": false
    });

    expect(() => parseModelOutput(raw)).toThrow();
  })
  
  it("Should throw missing field",() =>{
    const raw = JSON.stringify({
      "type": "fire",
      "location": ["Naa diri sa amo"],
      "needsImmediateRescue": false
    });

    expect(() => parseModelOutput(raw)).toThrow();
  })

})