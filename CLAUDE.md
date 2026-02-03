# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Trans-aware Measurement Kit - a privacy-first web tool that guides trans/nonbinary users through dysphoria-aware body measurement entry and generates tailor-ready exports (PDF and JSON).

**Current Status:** Specification phase - implementation not yet started.

## Recommended Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS or CSS modules
- **PDF Generation:** @react-pdf/renderer (client-side) or pdf-lib
- **Form State:** zod schema + react-hook-form
- **Persistence:** localStorage with versioned migrations

## Architecture Guidelines

### Privacy-First Constraints
- All measurement processing must be client-side only
- No server-side storage of measurement data
- Server only serves static assets
- PDF generation must be client-side
- Include one-click "Clear my data" functionality

### Key Systems to Implement

1. **Term Dictionary System:** User-selected terminology swaps UI labels (e.g., "chest/bust" synonyms)
2. **Configuration-Driven Wizard:** Step config objects drive UI (diagram + fields + help text)
3. **Measurement Schema:** Zod schema with unit conversion helpers (cm/in)
4. **Schema Versioning:** JSON exports include `schema_version` field for future migrations

### Dysphoria-Aware UX Requirements
- Every measurement step must include skip option (export still works with missing data)
- Alternative phrasing based on user-selected terms
- No required gender fields
- No body photos or mirror-demanding instructions
- Include "ask a trusted person" suggestions
- "Take a break" state with localStorage-based session resume

## User Flow

1. Landing page (privacy promise + feature overview)
2. Comfort & consent screen (tone, language, goals, context toggles)
3. Measurement wizard (Quick: 8 steps, Full: 18-24 steps)
4. Review screen (editable measurement table + tailor notes)
5. Export (PDF, JSON, or text for tailor intro)

## Measurement Sets

**Quick mode (8):** height, shoulder width, chest/bust, waist, hip, inseam, thigh, neck

**Full mode adds:** underbust, compressed chest (if binding), high hip, rise front/back, outseam, knee, calf, bicep, sleeve length, wrist, torso length, shoulder slope, fit preference sliders
