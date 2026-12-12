import { triage } from "../src/triage.js";

try {
  let report = await triage(
  "May lindol tsaka yung kapatid ko ay na trap sa aming bahay NEED PO NAMIN NG HELP PLS!!!!"
);
console.log(report);
}catch(err){
  console.log(err.message)
}
