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
  type: z.enum (incidentType),
  severity: z.enum(incidentSeverity),
  location: z.array(z.string()),
  needsImmediateRescue: z.boolean()
});

export const TriageRequestSchema = z.object({
  text: z.string().trim().min(1).max(2000)
});