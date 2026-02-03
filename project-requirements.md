# One-page sheet: MVP2 “Trans-aware Measurements” (developer handoff)

## Source
 * https://chatgpt.com/share/69825b6a-51c8-8011-baef-851f45e2668e

## Product name

Trans-aware Measurement Kit (working title)

## Goal

A free web tool that guides trans/nonbinary users through dysphoria-aware measurement entry and generates:
 * Tailor-ready PDF (printable)
 * JSON export following an open schema
All with warm, affirming tone, minimal data retention, and optional anonymity.

## Non-goals (v1)
 * Photo upload / body scanning
 * Account system (optional later)
 * Pattern generation
 * Payments / ecommerce

## Target users
 * Trans and nonbinary people seeking tailoring or better fit
 * Tailors who need a clean spec without invasive questioning

## Core user flow (MVP)
    1. Landing page: “Free measurement kit” + privacy promise + what you’ll get (PDF + JSON)

	2. “Comfort & consent” screen:
 * choose tone: Warm (default) / Neutral
 * 	choose language: “chest/bust” synonyms, “front rise” synonyms, etc.
 * 	choose goals: neutral fit, masc-leaning, femme-leaning (for ease defaults only)
 * 	choose context toggles:
 * 	I bind sometimes
 * 	I tuck sometimes
 * 	My measurements fluctuate

	3.	Measurement wizard (step-by-step):
 * 	Each step has: diagram, how-to text, “skip”, and optional “why this matters”
 * 	Two modes:
 * 	Quick (8 measurements)
 * 	Full (18–24 measurements)

	4.	Review screen:
 * 	show measurement table
 * 	show “notes for tailor” (generated + editable)
 * 	allow manual edits

	5.	Export:
 * 	Download PDF
 * 	Download JSON
 * 	Copy a short “tailor intro” paragraph

## Measurement sets

### Quick mode (8)
 * height
 * shoulder width
 * chest/bust circumference (relaxed)
 * waist circumference
 * hip circumference (full/seat)
 * inseam
 * thigh circumference (high)
 * neck circumference (for tees)

### Full mode (additions)
 * underbust (if relevant)
 * chest/bust compressed (if binding toggle)
 * high hip
 * rise front / rise back
 * outseam
 * knee circumference
 * calf circumference
 * bicep circumference
 * sleeve length
 * wrist circumference
 * torso length (HPS to waist)
 * shoulder slope (optional qualitative)
 * fit preference sliders:
   * ease: fitted ↔ relaxed
   * waist position: high ↔ mid ↔ low
   * leg: tapered ↔ straight ↔ wide
   * tee: cropped ↔ standard ↔ longline

## Dysphoria-aware UX requirements
 * Every measurement step must include:
   * Skip (and still complete export)
   * Alternative phrasing (user-selected terms)
   * "You're in control" microcopy
 * No required gender fields
 * No body photos
 * Avoid mirror-demanding instructions; allow "ask a trusted person" suggestion
 * Include a "take a break" state with resume link (local only)

## Privacy & data handling (must-have)
 * Default: no account
 * Store draft data only in localStorage (or IndexedDB) unless user chooses to export/share
 * If any server exists: it should only serve static assets (no measurement persistence)
 * PDF generation should be client-side if feasible
 * Add a "Clear my data" button (one click) + auto-clear option (e.g., after download)

## Outputs

### PDF (Tailor Sheet)
 * Title + date
 * Measurement table (metric + imperial toggle)
 * Fit preferences summary
 * Context notes (optional):
   * "binding sometimes" / "tucking sometimes" (user-controlled wording)
   * "Notes for tailor" paragraph (editable)
   * Contact field (optional; empty by default)

### JSON export
 * Include schema version and units
 * Include both "user_terms" and "tailor_terms"
 * Example top-level:
   * schema_version: "0.1.0"
   * units: "cm"
   * measurements: { waist_circumference: 84, ... }
   * preferences: { ease: "fitted", waist_position: "mid", ... }
   * context: { binding: true, tucking: false, fluctuation: "high" }
   * notes: "..."

## Recommended stack (Claude Code-friendly)
 * Next.js (App Router) + TypeScript
 * Tailwind or simple CSS modules (keep it light)
 * PDF generation: @react-pdf/renderer (client-side) OR pdf-lib (lighter, but more manual)
 * Form state: zod schema + react-hook-form
 * Local persistence: localStorage with versioned migrations
 * Accessibility: keyboard nav, readable defaults

### Key implementation tasks

1. Measurement schema (zod) + unit conversion helpers (cm/in)
2. "Term dictionary" system:
   * user selects terms; UI labels swap accordingly
3. Wizard component:
   * step config drives UI (diagram + fields + help text)
4. Review + export
5. One-click "Clear data"
6. Basic analytics only if privacy-respecting (or none)

### Definition of done (MVP)
 * Quick + Full flows work
 * PDF downloads correctly
 * JSON downloads correctly
 * No server stores measurements
 * Warm tone present throughout
 * Accessible on mobile

### Stretch goals (nice-to-have)
 * "Tailor pack" share link that encodes JSON locally (NOT server) — e.g., downloadable .json + QR code
 * Multilingual (later)
 * Community-contributed term packs (open source)