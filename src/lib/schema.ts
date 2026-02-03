import { z } from "zod";

export const measurementUnitSchema = z.enum(["cm", "in"]);

export const toneSchema = z.enum(["warm", "neutral"]);

export const fitGoalSchema = z.enum(["neutral", "masc", "femme"]);

export const termPreferencesSchema = z.object({
  chest: z.enum(["chest", "bust", "upper torso"]),
  hip: z.enum(["hip", "seat", "lower torso"]),
  waist: z.enum(["waist", "natural waist", "midsection"]),
});

export const contextTogglesSchema = z.object({
  binding: z.boolean(),
  tucking: z.boolean(),
  fluctuation: z.boolean(),
});

export const userPreferencesSchema = z.object({
  tone: toneSchema,
  unit: measurementUnitSchema,
  fitGoal: fitGoalSchema,
  terms: termPreferencesSchema,
  context: contextTogglesSchema,
});

export const measurementSchema = z.object({
  value: z.number().nullable(),
  unit: measurementUnitSchema,
  skipped: z.boolean(),
  notes: z.string().optional(),
});

export const measurementSetSchema = z.object({
  height: measurementSchema,
  shoulderWidth: measurementSchema,
  chest: measurementSchema,
  waist: measurementSchema,
  hip: measurementSchema,
  inseam: measurementSchema,
  thigh: measurementSchema,
  neck: measurementSchema,
});

export const exportDataSchema = z.object({
  schema_version: z.string(),
  exported_at: z.string(),
  preferences: userPreferencesSchema,
  measurements: measurementSetSchema,
  tailorNotes: z.string(),
});

export const storedSessionSchema = z.object({
  version: z.string(),
  lastUpdated: z.string(),
  preferences: userPreferencesSchema.nullable(),
  measurements: measurementSetSchema.partial(),
  currentStep: z.number(),
  tailorNotes: z.string(),
});

// Default values
export const defaultMeasurement = (): z.infer<typeof measurementSchema> => ({
  value: null,
  unit: "cm",
  skipped: false,
});

export const defaultMeasurementSet = (): z.infer<typeof measurementSetSchema> => ({
  height: defaultMeasurement(),
  shoulderWidth: defaultMeasurement(),
  chest: defaultMeasurement(),
  waist: defaultMeasurement(),
  hip: defaultMeasurement(),
  inseam: defaultMeasurement(),
  thigh: defaultMeasurement(),
  neck: defaultMeasurement(),
});

export const defaultPreferences = (): z.infer<typeof userPreferencesSchema> => ({
  tone: "warm",
  unit: "cm",
  fitGoal: "neutral",
  terms: {
    chest: "chest",
    hip: "hip",
    waist: "waist",
  },
  context: {
    binding: false,
    tucking: false,
    fluctuation: false,
  },
});
