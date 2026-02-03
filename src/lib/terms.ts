import type { MeasurementKey, TermPreferences, Tone } from "@/types";

// User-friendly display terms based on user preferences
export function getDisplayTerm(
  key: MeasurementKey,
  terms: TermPreferences
): string {
  const termMap: Record<MeasurementKey, string> = {
    height: "Height",
    shoulderWidth: "Shoulder Width",
    chest: terms.chest.charAt(0).toUpperCase() + terms.chest.slice(1),
    waist: terms.waist.charAt(0).toUpperCase() + terms.waist.slice(1),
    hip: terms.hip.charAt(0).toUpperCase() + terms.hip.slice(1),
    inseam: "Inseam",
    thigh: "Thigh",
    neck: "Neck",
  };
  return termMap[key];
}

// Standard tailor terms (always used in exports for tailor clarity)
export const tailorTerms: Record<MeasurementKey, string> = {
  height: "Height",
  shoulderWidth: "Shoulder Width",
  chest: "Chest/Bust",
  waist: "Natural Waist",
  hip: "Hip",
  inseam: "Inseam",
  thigh: "Thigh Circumference",
  neck: "Neck Circumference",
};

// Warm vs neutral tone instructions
interface InstructionSet {
  warm: string;
  neutral: string;
}

export const instructions: Record<MeasurementKey, InstructionSet> = {
  height: {
    warm: "Stand comfortably against a wall, or ask a trusted person to help. No need to stretch up—just relax and be yourself.",
    neutral: "Stand with your back against a wall, heels together. Mark the top of your head and measure from floor to mark.",
  },
  shoulderWidth: {
    warm: "From the edge of one shoulder to the other, across your back. A friend can help make this easier.",
    neutral: "Measure across the back from shoulder point to shoulder point, where the arm meets the shoulder.",
  },
  chest: {
    warm: "Wrap the tape around the fullest part of your chest, keeping it level. Breathe normally—this isn't about holding anything in.",
    neutral: "Measure around the fullest part of the chest/bust, keeping the tape parallel to the floor.",
  },
  waist: {
    warm: "Find where your body naturally bends when you lean to the side. That's your natural waist—wrap the tape there gently.",
    neutral: "Measure around the natural waistline, typically the narrowest part of the torso above the navel.",
  },
  hip: {
    warm: "Around the fullest part of your hips and seat, usually about 8 inches below your waist. Keep the tape level.",
    neutral: "Measure around the fullest part of the hips/seat, typically 7-9 inches below the natural waist.",
  },
  inseam: {
    warm: "From your inner leg (where it meets your body) down to your ankle. Sitting down can make this more comfortable.",
    neutral: "Measure from the crotch seam to the bottom of the ankle bone along the inner leg.",
  },
  thigh: {
    warm: "Around the fullest part of your thigh, near the top. Stand relaxed—no need to flex.",
    neutral: "Measure around the fullest part of the thigh, typically just below the crotch.",
  },
  neck: {
    warm: "Around the base of your neck, where a collar would sit. Keep it comfortable—you should be able to fit two fingers under the tape.",
    neutral: "Measure around the base of the neck, at the collar line. Add 0.5 inch for comfort.",
  },
};

export function getInstruction(key: MeasurementKey, tone: Tone): string {
  return instructions[key][tone];
}

// Help text for each measurement
export const helpTexts: Record<MeasurementKey, string> = {
  height: "Your overall height from floor to top of head. Used for overall garment proportions.",
  shoulderWidth: "The width across your shoulders. Important for jackets, shirts, and dresses.",
  chest: "The circumference of your chest. Key measurement for tops and dresses.",
  waist: "Your natural waist circumference. Used for pants, skirts, and fitted garments.",
  hip: "The circumference at your hips. Essential for pants, skirts, and dresses.",
  inseam: "Your inner leg length. Determines trouser length.",
  thigh: "The circumference of your thigh. Important for fitted pants.",
  neck: "Your neck circumference. Used for collared shirts and necklines.",
};
