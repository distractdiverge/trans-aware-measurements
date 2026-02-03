"use client";

import { useRouter } from "next/navigation";
import { useMeasurements } from "@/hooks/useMeasurements";
import { quickModeSteps, TOTAL_QUICK_STEPS } from "@/lib/measurements";
import { StepIndicator } from "./StepIndicator";
import { MeasurementStep } from "./MeasurementStep";
import { Button } from "@/components/ui/Button";
import type { Measurement } from "@/types";

export function WizardContainer() {
  const router = useRouter();
  const {
    preferences,
    measurements,
    currentStep,
    isLoaded,
    updateMeasurement,
    skipMeasurement,
    setCurrentStep,
  } = useMeasurements();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!preferences) {
    router.push("/comfort");
    return null;
  }

  const stepConfig = quickModeSteps[currentStep];
  const currentMeasurement = measurements[stepConfig.key];

  const handleSave = (measurement: Measurement) => {
    updateMeasurement(stepConfig.key, measurement);
    if (currentStep < TOTAL_QUICK_STEPS - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push("/review");
    }
  };

  const handleSkip = () => {
    skipMeasurement(stepConfig.key);
    if (currentStep < TOTAL_QUICK_STEPS - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push("/review");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleTakeBreak = () => {
    // Session is auto-saved, just navigate home
    router.push("/");
  };

  return (
    <div className="space-y-6">
      <StepIndicator currentStep={currentStep} totalSteps={TOTAL_QUICK_STEPS} />

      <MeasurementStep
        config={stepConfig}
        measurement={currentMeasurement}
        tone={preferences.tone}
        unit={preferences.unit}
        terms={preferences.terms}
        onSave={handleSave}
        onSkip={handleSkip}
        onBack={handleBack}
        isFirst={currentStep === 0}
        isLast={currentStep === TOTAL_QUICK_STEPS - 1}
      />

      <div className="text-center">
        <Button variant="ghost" onClick={handleTakeBreak} className="text-sm">
          Take a break (progress saved)
        </Button>
      </div>
    </div>
  );
}
