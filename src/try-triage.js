import { triage } from "./triage.js";

try {
  let report = await triage(
  "Naay baha diri sa deca homes tunghaan, ni sud na sa among balay huhu patabang mi kay di najud makaya"
);
console.log(report);
}catch(err){
  console.log(err.message)
}
