import type { StoredSession, UserPreferences, MeasurementSet } from "@/types";
import { storedSessionSchema, defaultMeasurementSet } from "./schema";

const STORAGE_KEY = "trans-aware-measurements-session";
const CURRENT_VERSION = "0.1.0";

function createEmptySession(): StoredSession {
  return {
    version: CURRENT_VERSION,
    lastUpdated: new Date().toISOString(),
    preferences: null,
    measurements: {},
    currentStep: 0,
    tailorNotes: "",
  };
}

export function loadSession(): StoredSession {
  if (typeof window === "undefined") {
    return createEmptySession();
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return createEmptySession();
    }

    const parsed = JSON.parse(stored);
    const validated = storedSessionSchema.safeParse(parsed);

    if (validated.success) {
      return validated.data;
    }

    // If validation fails, try to migrate or return empty
    console.warn("Session validation failed, starting fresh:", validated.error);
    return createEmptySession();
  } catch (error) {
    console.error("Failed to load session:", error);
    return createEmptySession();
  }
}

export function saveSession(session: Partial<StoredSession>): void {
  if (typeof window === "undefined") return;

  try {
    const current = loadSession();
    const updated: StoredSession = {
      ...current,
      ...session,
      lastUpdated: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Failed to save session:", error);
  }
}

export function savePreferences(preferences: UserPreferences): void {
  saveSession({ preferences });
}

export function saveMeasurements(measurements: Partial<MeasurementSet>): void {
  const current = loadSession();
  saveSession({
    measurements: {
      ...current.measurements,
      ...measurements,
    },
  });
}

export function saveCurrentStep(step: number): void {
  saveSession({ currentStep: step });
}

export function saveTailorNotes(notes: string): void {
  saveSession({ tailorNotes: notes });
}

export function clearAllData(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function hasExistingSession(): boolean {
  if (typeof window === "undefined") return false;
  const session = loadSession();
  return session.preferences !== null || Object.keys(session.measurements).length > 0;
}

export function getCompleteMeasurements(): MeasurementSet {
  const session = loadSession();
  const defaults = defaultMeasurementSet();

  return {
    height: session.measurements.height ?? defaults.height,
    shoulderWidth: session.measurements.shoulderWidth ?? defaults.shoulderWidth,
    chest: session.measurements.chest ?? defaults.chest,
    waist: session.measurements.waist ?? defaults.waist,
    hip: session.measurements.hip ?? defaults.hip,
    inseam: session.measurements.inseam ?? defaults.inseam,
    thigh: session.measurements.thigh ?? defaults.thigh,
    neck: session.measurements.neck ?? defaults.neck,
  };
}
