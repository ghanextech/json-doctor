# Architecture — JSON Doctor

## 1. Overview

**JSON Doctor** (`@ghanextech/json-doctor`) is a browser-first developer utility for validating, formatting, minifying, and diagnosing JSON payloads.

The architecture is designed around a strict two-phase boundary:

1. **Phase 1 — Standard Mode (Implemented Core / Active Baseline):** 100% local, zero-network JSON processing running in the browser using React, TypeScript, Vite, and native `JSON.parse` / `JSON.stringify`.
2. **Phase 2 — AI Intelligence (Planned):** Optional, opt-in Groq-powered assistance (error explanation, smart repair, structure explanation, schema generation, data quality analysis, and API response explanation) layered cleanly on top of Phase 1 without creating any runtime dependency from Standard Mode to AI services.

```mermaid
flowchart TB
    User["User (Browser)"]

    subgraph Frontend["Frontend Application (React + TypeScript + Vite)"]
        UI["UI Components (Toolbar, Editors, Status/Diagnostics, File Controls)"]
        ModeMgr["Mode Manager (Planned: Standard vs AI Intelligence)"]

        subgraph Phase1["Phase 1: Standard Mode (Local-Only)"]
            Core["Core JSON Engine (src/parser/jsonDoctor.ts -> planned src/core/)"]
            FileOps["Local File Upload / Clipboard / Download"]
        end

        subgraph Phase2["Phase 2: AI Intelligence (Planned, Opt-In)"]
            AIConfig["BYOK Groq Configuration & Consent Gate"]
            AIService["AI Service Client & Prompt Builder"]
            AIValidator["Local AI Output Validator & Diff Preview"]
        end
    end

    Groq["Groq API (External, Opt-In Only)"]

    User --> UI
    UI --> ModeMgr
    ModeMgr --> Phase1
    ModeMgr -.->|"Optional & Opt-In"| Phase2
    Core --> FileOps
    AIService -.->|"Only after explicit user consent"| Groq
    Groq -.-> AIValidator
    AIValidator -.->|"Validated locally before Apply"| Core
```

---

## 2. Current Repository Baseline (As-Is)

Based on the current repository state:

- **Entry & Shell:** `index.html` loads `src/main.tsx`, which mounts `src/App.tsx` with `src/index.css` (`@import "tailwindcss";`).
- **UI & State (`src/App.tsx`):** Currently houses the toolbar, sample loaders, file upload/copy/download handlers, validation status banner, diagnostics display, and input/output `<textarea>` editors.
- **Core Parser (`src/parser/jsonDoctor.ts`):** Referenced by `src/App.tsx` for `validateJson`, `formatJson`, `minifyJson`, and `FormatOptions`.
- **Tests & Tooling:** Configured via `vite.config.ts` (Vitest in `node` environment, matching `tests/**/*.test.ts`) and `tsconfig.json` (`strict: true`, `ES2022`, `include: ["src", "tests"]`).

> **Architectural Note:** The current single-component UI (`src/App.tsx`) and single parser module (`src/parser/jsonDoctor.ts`) work cleanly for the initial MVP. As Phase 1 expands (e.g., Web Worker offloading) and Phase 2 is introduced, responsibilities should be separated incrementally along the module boundaries below without breaking existing behavior.

---

## 3. Target Two-Phase Architecture

### 3.1 Phase 1: Standard Mode Architecture (Local-Only)

Phase 1 has **zero external network dependencies**, **no backend**, **no database**, and **no authentication**.

#### Responsibilities
- **App Shell & State (`src/app/` — planned refactor):**
  - `App.tsx`: Top-level layout composition.
  - `appState.ts`: Editor input/output state, formatting options (`indent`, `sortKeys`), and non-destructive output handling.
  - `modeManager.ts`: Switches between Standard Mode (default) and AI Intelligence Mode without coupling Standard Mode to AI modules.
- **UI Components (`src/components/` — planned extraction from `src/App.tsx`):**
  - `layout/`: Header, privacy badge, responsive two-pane workspace.
  - `toolbar/`: Format, Minify, indent selector, sort keys toggle, sample loaders, file actions, clear.
  - `editor/`: Input JSON and Output JSON panes with line counts.
  - `status/`: Valid JSON statistics banner and syntax error diagnostics panel (line, column, message, hint, code snippet).
  - `common/`: Reusable buttons, badges, and confirmation modals.
- **Core Processing (`src/core/` — planned evolution from `src/parser/jsonDoctor.ts`):**
  - `parser/`: Syntax parsing and validation.
  - `formatter/`: Indentation (`2`, `4`, `tab`), recursive key sorting, and minification.
  - `diagnostics/`: Line/column calculation, contextual snippet extraction, and human-friendly syntax hints.
  - `statistics/`: Raw byte size, minified byte size, savings percentage, key count, max nesting depth, and root type.
  - `types/`: Shared TypeScript interfaces (`ValidationResult`, `FormatOptions`, `JsonStats`, `SyntaxDiagnostic`).
- **Workers (`src/workers/` — planned):**
  - Optional Web Worker wrapper around `src/core/` so multi-megabyte JSON payloads do not block the main UI thread.

### 3.2 Phase 2: AI Intelligence Architecture (Optional, Groq-Powered)

Phase 2 is strictly **opt-in** and layered on top of Phase 1.

#### Six Planned AI Capabilities (`src/features/intelligence/`)
1. **Error Explainer (`error-explainer/`):** Translates parser errors into plain-language explanations.
2. **Smart JSON Repair (`json-repair/`):** Proposes syntax repairs as a reviewable diff/preview.
3. **Structure Explainer (`structure-explainer/`):** Summarizes complex nested JSON structures.
4. **JSON Schema Generator (`schema-generator/`):** Generates JSON Schema drafts from sample JSON.
5. **Data Quality Analysis (`data-quality/`):** Flags missing, inconsistent, or suspicious values.
6. **API Response Explainer (`api-explainer/`):** Explains API payload fields, types, and relationships.

#### Groq Integration Approach
- **BYOK (Bring Your Own Key):** Users supply their own personal Groq API key in `configuration/`. **No shared Ghanex Groq API key** may ever be embedded in frontend code or committed to the repository.
- **Key Storage:** Stored only in browser memory or explicit user-controlled browser storage (e.g., `sessionStorage` / opt-in `localStorage`), never transmitted to any Ghanex server.
- **Optional Local Proxy (`server/` — future Phase 2 decision):** If CORS, rate-limiting, or key-isolation requirements make direct browser-to-Groq calls unsuitable, a lightweight stateless proxy under `server/` may be introduced later. No backend is required or implemented today.
- **Local Verification Gate:** Every AI-generated JSON repair or JSON Schema output **must** pass local `validateJson()` before it can be applied, and **never** silently overwrites the user's original input.

---

## 4. Conceptual Shared TypeScript Contracts

These conceptual contracts define the boundary between UI, Core Processing, and AI Services (no implementation files are added in this architecture phase):

```ts
// Core Phase 1 Contracts (Conceptual)
export type IndentOption = 2 | 4 | 'tab';

export interface FormatOptions {
  indent: IndentOption;
  sortKeys: boolean;
}

export interface JsonStats {
  rootType: string;
  rawBytes: number;
  minifiedBytes: number;
  savingsPercent: number;
  keys: number;
  maxDepth: number;
}

export interface SyntaxDiagnostic {
  line: number;
  column: number;
  message: string;
  hint: string;
  snippet?: string;
}

export type ValidationResult =
  | { valid: true; stats: JsonStats }
  | { valid: false; error: SyntaxDiagnostic };

// Phase 2 AI Contracts (Conceptual)
export type AiFeatureId =
  | 'error-explainer'
  | 'json-repair'
  | 'structure-explainer'
  | 'schema-generator'
  | 'data-quality'
  | 'api-explainer';

export interface AiRequestContext {
  feature: AiFeatureId;
  payload: string;
  diagnostic?: SyntaxDiagnostic;
  userApprovedDataSharing: boolean;
}

export interface AiResponseResult {
  feature: AiFeatureId;
  summary: string;
  suggestedJson?: string;
  localValidation?: ValidationResult;
}
```

---

## 5. Module Dependencies & Architectural Boundaries

```mermaid
flowchart LR
    UI["components / features"] --> App["app (State & ModeManager)"]
    UI --> Core["core (Parser, Formatter, Diagnostics, Stats)"]
    App --> Core
    AI["features/intelligence"] --> Services["services (Groq Client)"]
    AI --> Core
    Workers["workers"] --> Core
```

### Strict Boundary Rules
1. **`core/` has zero UI and zero network dependencies.** It must remain pure TypeScript runnable in both browser and Node (`vitest`).
2. **Phase 1 never imports from `features/intelligence/` or `services/`.** Removing Phase 2 must leave Standard Mode 100% functional.
3. **AI features depend on `core/`, not vice versa.** AI-suggested JSON is always validated through `core/` before user acceptance.
4. **No duplicate logic between `core/` and `features/standard/`.** `core/` owns the algorithms; `features/standard/` (if extracted) only coordinates UI/feature state around `core/`.
5. **No silent mutation.** Input JSON is only modified when the user explicitly types, uploads, clears, or clicks **Apply** on a previewed AI repair.
