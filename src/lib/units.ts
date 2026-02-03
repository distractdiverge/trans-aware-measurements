import type { MeasurementUnit } from "@/types";

const CM_PER_INCH = 2.54;

export function cmToInches(cm: number): number {
  return Math.round((cm / CM_PER_INCH) * 10) / 10;
}

export function inchesToCm(inches: number): number {
  return Math.round(inches * CM_PER_INCH * 10) / 10;
}

export function convertMeasurement(
  value: number,
  fromUnit: MeasurementUnit,
  toUnit: MeasurementUnit
): number {
  if (fromUnit === toUnit) return value;
  return fromUnit === "cm" ? cmToInches(value) : inchesToCm(value);
}

export function formatMeasurement(
  value: number | null,
  unit: MeasurementUnit
): string {
  if (value === null) return "—";
  const unitLabel = unit === "cm" ? "cm" : '"';
  return `${value}${unitLabel}`;
}

export function formatMeasurementWithBoth(
  value: number | null,
  primaryUnit: MeasurementUnit
): string {
  if (value === null) return "—";

  const primary = formatMeasurement(value, primaryUnit);
  const secondaryUnit = primaryUnit === "cm" ? "in" : "cm";
  const secondaryValue = convertMeasurement(value, primaryUnit, secondaryUnit);
  const secondary = formatMeasurement(secondaryValue, secondaryUnit);

  return `${primary} (${secondary})`;
}

export function getUnitLabel(unit: MeasurementUnit): string {
  return unit === "cm" ? "centimeters" : "inches";
}

export function getUnitAbbreviation(unit: MeasurementUnit): string {
  return unit === "cm" ? "cm" : "in";
}
