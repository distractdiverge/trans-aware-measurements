"use client";

import { useState } from "react";
import type { StepConfig, Measurement, MeasurementUnit, Tone, TermPreferences } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { getDisplayTerm } from "@/lib/terms";
import { getUnitAbbreviation } from "@/lib/units";

interface MeasurementStepProps {
  config: StepConfig;
  measurement: Measurement;
  tone: Tone;
  unit: MeasurementUnit;
  terms: TermPreferences;
  onSave: (measurement: Measurement) => void;
  onSkip: () => void;
  onBack: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function MeasurementStep({
  config,
  measurement,
  tone,
  unit,
  terms,
  onSave,
  onSkip,
  onBack,
  isFirst,
  isLast,
}: MeasurementStepProps) {
  const [value, setValue] = useState<string>(
    measurement.value !== null ? String(measurement.value) : ""
  );
  const [showHelp, setShowHelp] = useState(false);

  const displayTerm = getDisplayTerm(config.key, terms);
  const instruction = tone === "warm" ? config.warmInstruction : config.neutralInstruction;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numValue = value ? parseFloat(value) : null;
    onSave({
      value: numValue,
      unit,
      skipped: false,
      notes: measurement.notes,
    });
  };

  const handleSkip = () => {
    onSkip();
  };

  return (
    <Card className="max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
            {displayTerm}
          </h2>
          <p className="text-gray-600 dark:text-gray-300">{instruction}</p>
        </div>

        {/* Diagram placeholder */}
        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-8 flex items-center justify-center">
          <div className="text-center text-gray-500 dark:text-gray-400">
            <svg
              className="w-16 h-16 mx-auto mb-2 opacity-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-sm">{config.diagramAlt}</p>
          </div>
        </div>

        <div className="space-y-4">
          <Input
            type="number"
            step="0.1"
            min="0"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={`Enter measurement`}
            suffix={getUnitAbbreviation(unit)}
            aria-label={`${displayTerm} measurement in ${unit === "cm" ? "centimeters" : "inches"}`}
          />

          <button
            type="button"
            onClick={() => setShowHelp(!showHelp)}
            className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
          >
            {showHelp ? "Hide help" : "Need help?"}
          </button>

          {showHelp && (
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg text-sm text-gray-700 dark:text-gray-300">
              <p className="mb-2">{config.helpText}</p>
              {tone === "warm" && (
                <p className="text-purple-700 dark:text-purple-300">
                  Tip: If this measurement feels uncomfortable, you can always skip it. Your export will still work.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <Button type="submit" size="lg" className="w-full">
            {isLast ? "Review Measurements" : "Next"}
          </Button>

          <div className="flex gap-3">
            {!isFirst && (
              <Button
                type="button"
                variant="secondary"
                onClick={onBack}
                className="flex-1"
              >
                Back
              </Button>
            )}
            <Button
              type="button"
              variant="ghost"
              onClick={handleSkip}
              className="flex-1"
            >
              Skip this one
            </Button>
          </div>
        </div>
      </form>
    </Card>
  );
}
