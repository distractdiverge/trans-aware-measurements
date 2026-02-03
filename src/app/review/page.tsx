"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMeasurements } from "@/hooks/useMeasurements";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { quickModeSteps } from "@/lib/measurements";
import { getDisplayTerm, tailorTerms } from "@/lib/terms";
import { formatMeasurementWithBoth, convertMeasurement } from "@/lib/units";
import type { MeasurementKey, Measurement, ExportData } from "@/types";

export default function ReviewPage() {
  const router = useRouter();
  const {
    preferences,
    measurements,
    tailorNotes,
    isLoaded,
    setTailorNotes,
    updateMeasurement,
    clearData,
  } = useMeasurements();

  const [editingKey, setEditingKey] = useState<MeasurementKey | null>(null);
  const [editValue, setEditValue] = useState<string>("");
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    if (isLoaded && !preferences) {
      router.push("/comfort");
    }
  }, [isLoaded, preferences, router]);

  if (!isLoaded || !preferences) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  const handleEdit = (key: MeasurementKey) => {
    const measurement = measurements[key];
    setEditingKey(key);
    setEditValue(measurement.value !== null ? String(measurement.value) : "");
  };

  const handleSaveEdit = () => {
    if (editingKey) {
      const numValue = editValue ? parseFloat(editValue) : null;
      const updated: Measurement = {
        value: numValue,
        unit: preferences.unit,
        skipped: numValue === null,
      };
      updateMeasurement(editingKey, updated);
      setEditingKey(null);
      setEditValue("");
    }
  };

  const handleCancelEdit = () => {
    setEditingKey(null);
    setEditValue("");
  };

  const generateExportData = (): ExportData => {
    return {
      schema_version: "0.1.0",
      exported_at: new Date().toISOString(),
      preferences,
      measurements,
      tailorNotes,
    };
  };

  const handleDownloadJSON = () => {
    const data = generateExportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `measurements-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateTailorIntro = (): string => {
    const contextNotes: string[] = [];
    if (preferences.context.binding) {
      contextNotes.push("chest binding");
    }
    if (preferences.context.tucking) {
      contextNotes.push("tucking");
    }
    if (preferences.context.fluctuation) {
      contextNotes.push("measurements may fluctuate");
    }

    const fitNote =
      preferences.fitGoal === "neutral"
        ? "a balanced fit"
        : preferences.fitGoal === "masc"
        ? "a more masculine-leaning fit"
        : "a more feminine-leaning fit";

    let intro = `Hi! I'm sharing my body measurements for tailoring. I'm looking for ${fitNote}.`;

    if (contextNotes.length > 0) {
      intro += ` Please note: ${contextNotes.join(", ")}.`;
    }

    if (tailorNotes) {
      intro += ` Additional notes: ${tailorNotes}`;
    }

    return intro;
  };

  const handleCopyIntro = () => {
    navigator.clipboard.writeText(generateTailorIntro());
  };

  const handleClearData = () => {
    clearData();
    setShowClearConfirm(false);
    router.push("/");
  };

  const completedCount = Object.values(measurements).filter(
    (m) => m.value !== null
  ).length;
  const skippedCount = Object.values(measurements).filter(
    (m) => m.skipped
  ).length;

  return (
    <div className="space-y-8 py-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
          Review Your Measurements
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          {completedCount} measurements recorded
          {skippedCount > 0 && `, ${skippedCount} skipped`}
        </p>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Measurements
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="pb-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Measurement
                </th>
                <th className="pb-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Value
                </th>
                <th className="pb-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {quickModeSteps.map((step) => {
                const measurement = measurements[step.key];
                const isEditing = editingKey === step.key;

                return (
                  <tr
                    key={step.key}
                    className="border-b border-gray-100 dark:border-gray-800"
                  >
                    <td className="py-3 text-gray-900 dark:text-white">
                      {getDisplayTerm(step.key, preferences.terms)}
                    </td>
                    <td className="py-3">
                      {isEditing ? (
                        <div className="flex gap-2 items-center">
                          <Input
                            type="number"
                            step="0.1"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-24"
                            suffix={preferences.unit}
                          />
                          <Button size="sm" onClick={handleSaveEdit}>
                            Save
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={handleCancelEdit}
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : measurement.skipped ? (
                        <span className="text-gray-400 dark:text-gray-500 italic">
                          Skipped
                        </span>
                      ) : (
                        <span className="text-gray-900 dark:text-white">
                          {formatMeasurementWithBoth(
                            measurement.value,
                            preferences.unit
                          )}
                        </span>
                      )}
                    </td>
                    <td className="py-3">
                      {!isEditing && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleEdit(step.key)}
                        >
                          Edit
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Notes for Your Tailor
        </h2>
        <textarea
          value={tailorNotes}
          onChange={(e) => setTailorNotes(e.target.value)}
          placeholder="Any additional notes about fit preferences, problem areas, or requests..."
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-y min-h-[100px]"
        />
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Export Your Data
        </h2>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => router.push("/review/pdf")}
              className="flex-1"
            >
              Download PDF
            </Button>
            <Button
              variant="secondary"
              onClick={handleDownloadJSON}
              className="flex-1"
            >
              Download JSON
            </Button>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Tailor Introduction
            </h3>
            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-sm text-gray-700 dark:text-gray-300 mb-3">
              {generateTailorIntro()}
            </div>
            <Button variant="secondary" size="sm" onClick={handleCopyIntro}>
              Copy to Clipboard
            </Button>
          </div>
        </div>
      </Card>

      <Card className="border-red-200 dark:border-red-800">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Clear All Data
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          This will permanently delete all your measurements and preferences from this device.
        </p>
        {showClearConfirm ? (
          <div className="flex gap-3">
            <Button variant="danger" onClick={handleClearData}>
              Yes, Clear Everything
            </Button>
            <Button variant="secondary" onClick={() => setShowClearConfirm(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <Button variant="ghost" onClick={() => setShowClearConfirm(true)}>
            Clear My Data
          </Button>
        )}
      </Card>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={() => router.push("/measure")} className="flex-1">
          Back to Measurements
        </Button>
        <Button variant="ghost" onClick={() => router.push("/")} className="flex-1">
          Home
        </Button>
      </div>
    </div>
  );
}
