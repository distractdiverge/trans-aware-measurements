"use client";

import { useState, useEffect, useCallback } from "react";
import type { MeasurementSet, UserPreferences, MeasurementKey, Measurement } from "@/types";
import {
  loadSession,
  savePreferences,
  saveMeasurements,
  saveCurrentStep,
  saveTailorNotes,
  clearAllData,
  getCompleteMeasurements,
} from "@/lib/storage";
import { defaultPreferences, defaultMeasurement } from "@/lib/schema";

export function useMeasurements() {
  const [preferences, setPreferencesState] = useState<UserPreferences>(defaultPreferences());
  const [measurements, setMeasurementsState] = useState<MeasurementSet>(getCompleteMeasurements());
  const [currentStep, setCurrentStepState] = useState(0);
  const [tailorNotes, setTailorNotesState] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const session = loadSession();
    if (session.preferences) {
      setPreferencesState(session.preferences);
    }
    setMeasurementsState(getCompleteMeasurements());
    setCurrentStepState(session.currentStep);
    setTailorNotesState(session.tailorNotes);
    setIsLoaded(true);
  }, []);

  const setPreferences = useCallback((prefs: UserPreferences) => {
    setPreferencesState(prefs);
    savePreferences(prefs);
  }, []);

  const updateMeasurement = useCallback(
    (key: MeasurementKey, measurement: Measurement) => {
      setMeasurementsState((prev) => {
        const updated = { ...prev, [key]: measurement };
        saveMeasurements({ [key]: measurement });
        return updated;
      });
    },
    []
  );

  const skipMeasurement = useCallback((key: MeasurementKey) => {
    const skipped: Measurement = {
      ...defaultMeasurement(),
      skipped: true,
    };
    updateMeasurement(key, skipped);
  }, [updateMeasurement]);

  const setCurrentStep = useCallback((step: number) => {
    setCurrentStepState(step);
    saveCurrentStep(step);
  }, []);

  const setTailorNotes = useCallback((notes: string) => {
    setTailorNotesState(notes);
    saveTailorNotes(notes);
  }, []);

  const clearData = useCallback(() => {
    clearAllData();
    setPreferencesState(defaultPreferences());
    setMeasurementsState(getCompleteMeasurements());
    setCurrentStepState(0);
    setTailorNotesState("");
  }, []);

  const getCompletedCount = useCallback(() => {
    return Object.values(measurements).filter(
      (m) => m.value !== null || m.skipped
    ).length;
  }, [measurements]);

  return {
    preferences,
    measurements,
    currentStep,
    tailorNotes,
    isLoaded,
    setPreferences,
    updateMeasurement,
    skipMeasurement,
    setCurrentStep,
    setTailorNotes,
    clearData,
    getCompletedCount,
  };
}
