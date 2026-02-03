export type MeasurementUnit = "cm" | "in";

export type Tone = "warm" | "neutral";

export type FitGoal = "neutral" | "masc" | "femme";

export interface TermPreferences {
  chest: "chest" | "bust" | "upper torso";
  hip: "hip" | "seat" | "lower torso";
  waist: "waist" | "natural waist" | "midsection";
}

export interface ContextToggles {
  binding: boolean;
  tucking: boolean;
  fluctuation: boolean;
}

export interface UserPreferences {
  tone: Tone;
  unit: MeasurementUnit;
  fitGoal: FitGoal;
  terms: TermPreferences;
  context: ContextToggles;
}

export interface Measurement {
  value: number | null;
  unit: MeasurementUnit;
  skipped: boolean;
  notes?: string;
}

export interface MeasurementSet {
  height: Measurement;
  shoulderWidth: Measurement;
  chest: Measurement;
  waist: Measurement;
  hip: Measurement;
  inseam: Measurement;
  thigh: Measurement;
  neck: Measurement;
}

export type MeasurementKey = keyof MeasurementSet;

export interface StepConfig {
  key: MeasurementKey;
  standardTerm: string;
  warmInstruction: string;
  neutralInstruction: string;
  helpText: string;
  diagramAlt: string;
}

export interface ExportData {
  schema_version: string;
  exported_at: string;
  preferences: UserPreferences;
  measurements: MeasurementSet;
  tailorNotes: string;
}

export interface StoredSession {
  version: string;
  lastUpdated: string;
  preferences: UserPreferences | null;
  measurements: Partial<MeasurementSet>;
  currentStep: number;
  tailorNotes: string;
}
