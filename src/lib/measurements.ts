import type { MeasurementKey, StepConfig } from "@/types";
import { helpTexts, instructions } from "./terms";

// Quick mode: 8 essential measurements
export const quickModeSteps: StepConfig[] = [
  {
    key: "height",
    standardTerm: "Height",
    warmInstruction: instructions.height.warm,
    neutralInstruction: instructions.height.neutral,
    helpText: helpTexts.height,
    diagramAlt: "Diagram showing height measurement from floor to top of head",
  },
  {
    key: "shoulderWidth",
    standardTerm: "Shoulder Width",
    warmInstruction: instructions.shoulderWidth.warm,
    neutralInstruction: instructions.shoulderWidth.neutral,
    helpText: helpTexts.shoulderWidth,
    diagramAlt: "Diagram showing measurement across the back of shoulders",
  },
  {
    key: "chest",
    standardTerm: "Chest",
    warmInstruction: instructions.chest.warm,
    neutralInstruction: instructions.chest.neutral,
    helpText: helpTexts.chest,
    diagramAlt: "Diagram showing measurement around the fullest part of chest",
  },
  {
    key: "waist",
    standardTerm: "Waist",
    warmInstruction: instructions.waist.warm,
    neutralInstruction: instructions.waist.neutral,
    helpText: helpTexts.waist,
    diagramAlt: "Diagram showing measurement around the natural waistline",
  },
  {
    key: "hip",
    standardTerm: "Hip",
    warmInstruction: instructions.hip.warm,
    neutralInstruction: instructions.hip.neutral,
    helpText: helpTexts.hip,
    diagramAlt: "Diagram showing measurement around the fullest part of hips",
  },
  {
    key: "inseam",
    standardTerm: "Inseam",
    warmInstruction: instructions.inseam.warm,
    neutralInstruction: instructions.inseam.neutral,
    helpText: helpTexts.inseam,
    diagramAlt: "Diagram showing measurement along inner leg from crotch to ankle",
  },
  {
    key: "thigh",
    standardTerm: "Thigh",
    warmInstruction: instructions.thigh.warm,
    neutralInstruction: instructions.thigh.neutral,
    helpText: helpTexts.thigh,
    diagramAlt: "Diagram showing measurement around the fullest part of thigh",
  },
  {
    key: "neck",
    standardTerm: "Neck",
    warmInstruction: instructions.neck.warm,
    neutralInstruction: instructions.neck.neutral,
    helpText: helpTexts.neck,
    diagramAlt: "Diagram showing measurement around the base of neck",
  },
];

export function getStepConfig(key: MeasurementKey): StepConfig | undefined {
  return quickModeSteps.find((step) => step.key === key);
}

export function getMeasurementKeys(): MeasurementKey[] {
  return quickModeSteps.map((step) => step.key);
}

export const TOTAL_QUICK_STEPS = quickModeSteps.length;
