"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Toggle } from "@/components/ui/Toggle";
import { Card } from "@/components/ui/Card";
import { useMeasurements } from "@/hooks/useMeasurements";
import type { Tone, FitGoal, MeasurementUnit, TermPreferences, ContextToggles } from "@/types";

export default function ComfortPage() {
  const router = useRouter();
  const { preferences, setPreferences, isLoaded } = useMeasurements();

  const [tone, setTone] = useState<Tone>("warm");
  const [unit, setUnit] = useState<MeasurementUnit>("cm");
  const [fitGoal, setFitGoal] = useState<FitGoal>("neutral");
  const [terms, setTerms] = useState<TermPreferences>({
    chest: "chest",
    hip: "hip",
    waist: "waist",
  });
  const [context, setContext] = useState<ContextToggles>({
    binding: false,
    tucking: false,
    fluctuation: false,
  });

  useEffect(() => {
    if (isLoaded && preferences) {
      setTone(preferences.tone);
      setUnit(preferences.unit);
      setFitGoal(preferences.fitGoal);
      setTerms(preferences.terms);
      setContext(preferences.context);
    }
  }, [isLoaded, preferences]);

  const handleContinue = () => {
    setPreferences({
      tone,
      unit,
      fitGoal,
      terms,
      context,
    });
    router.push("/measure");
  };

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
          Let&apos;s Get Comfortable
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Set up your preferences before we start measuring. You can change these anytime.
        </p>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Tone & Language
        </h2>
        <div className="space-y-4">
          <Select
            label="How should I talk to you?"
            value={tone}
            onChange={(e) => setTone(e.target.value as Tone)}
            options={[
              { value: "warm", label: "Warm and supportive" },
              { value: "neutral", label: "Neutral and direct" },
            ]}
          />

          <Select
            label="Measurement units"
            value={unit}
            onChange={(e) => setUnit(e.target.value as MeasurementUnit)}
            options={[
              { value: "cm", label: "Centimeters (cm)" },
              { value: "in", label: "Inches (in)" },
            ]}
          />
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Terminology Preferences
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Choose the words you&apos;re most comfortable with. Your tailor will receive standard terms.
        </p>
        <div className="space-y-4">
          <Select
            label="For chest measurements, call it:"
            value={terms.chest}
            onChange={(e) => setTerms({ ...terms, chest: e.target.value as TermPreferences["chest"] })}
            options={[
              { value: "chest", label: "Chest" },
              { value: "bust", label: "Bust" },
              { value: "upper torso", label: "Upper torso" },
            ]}
          />

          <Select
            label="For waist measurements, call it:"
            value={terms.waist}
            onChange={(e) => setTerms({ ...terms, waist: e.target.value as TermPreferences["waist"] })}
            options={[
              { value: "waist", label: "Waist" },
              { value: "natural waist", label: "Natural waist" },
              { value: "midsection", label: "Midsection" },
            ]}
          />

          <Select
            label="For hip measurements, call it:"
            value={terms.hip}
            onChange={(e) => setTerms({ ...terms, hip: e.target.value as TermPreferences["hip"] })}
            options={[
              { value: "hip", label: "Hip" },
              { value: "seat", label: "Seat" },
              { value: "lower torso", label: "Lower torso" },
            ]}
          />
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Fit Goals
        </h2>
        <Select
          label="What style are you going for?"
          value={fitGoal}
          onChange={(e) => setFitGoal(e.target.value as FitGoal)}
          options={[
            { value: "neutral", label: "Neutral / balanced fit" },
            { value: "masc", label: "Masculine-leaning fit" },
            { value: "femme", label: "Feminine-leaning fit" },
          ]}
        />
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          This helps your tailor understand your preferences. It&apos;s optional and can be left as neutral.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Things Your Tailor Should Know
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          These help create more accurate notes. All optional.
        </p>
        <div className="space-y-4">
          <Toggle
            label="I bind my chest"
            description="Measurements will note this for better garment fit"
            checked={context.binding}
            onChange={(checked) => setContext({ ...context, binding: checked })}
          />

          <Toggle
            label="I tuck"
            description="Helps with trouser and underwear fit notes"
            checked={context.tucking}
            onChange={(checked) => setContext({ ...context, tucking: checked })}
          />

          <Toggle
            label="My measurements fluctuate"
            description="Due to hormones, cycle, weight changes, etc."
            checked={context.fluctuation}
            onChange={(checked) => setContext({ ...context, fluctuation: checked })}
          />
        </div>
      </Card>

      <div className="flex flex-col gap-3">
        <Button onClick={handleContinue} size="lg" className="w-full">
          Start Measuring
        </Button>
        <Button
          variant="ghost"
          onClick={() => router.push("/")}
          className="w-full"
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}
