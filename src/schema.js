import { z } from "zod";

const incidentType = [
  "fire",
  "flood",
  "landslide",
  "road_crash",
  "earthquake",
  "other"
]; 

const incidentSeverity = [
  "low",
  "moderate",
  "high",
  "severe"
];

export const TriageResultSchema = z.object({
  type: z.num (incidentType),
  severity: z.num(incidentSeverity),
  locations: z.array(z.string()),
  neesImmediateRescue: z.boolean()
});

export const TriageRequestSchema = z.object({
  text: z.string().trim().min(1).max(2000)
});