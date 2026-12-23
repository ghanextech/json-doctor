# Development Roadmap — JSON Doctor

JSON Doctor is structured into two sequential development phases. **Deployment remains a future decision** and is intentionally out of scope until both local quality gates and security reviews are complete.

---

## Phase 1: Standard Mode (100% Local)

**Goal:** Deliver a rock-solid, zero-network, privacy-first JSON utility in the browser.

### Milestones
1. **Project Foundation (Completed):**
   - React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Vitest setup.
   - Architecture, requirements, data-flow, security, and development documentation (`docs/`).
2. **Core Processing (Implemented Baseline):**
   - `validateJson`, `formatJson`, `minifyJson` in `src/parser/jsonDoctor.ts`.
   - Line/column error diagnostics, contextual snippets, and syntax hints.
   - Payload statistics (raw bytes, minified bytes, savings %, key count, max depth, root type).
3. **UI Integration (Implemented Baseline & Planned Refactor):**
   - Current single-view workspace in `src/App.tsx` (toolbar, input/output editors, status/diagnostics banner, upload/copy/download/samples).
   - *Planned:* Modularize UI into `src/components/` (`layout`, `editor`, `toolbar`, `status`, `common`) and `src/app/` (`appState.ts`, `modeManager.ts`) as complexity grows.
   - *Planned:* Offload large-payload processing to `src/workers/` (Web Worker).
4. **Testing & Local Acceptance:**
   - Maintain and expand Vitest unit tests (`tests/`) using synthetic valid and malformed JSON fixtures.
   - Verify `npm test` and `npm run build` pass cleanly on supported Node.js 20+ environments.

---

## Phase 2: AI Intelligence (Optional, Groq-Powered)

**Goal:** Layer optional, user-consented, BYOK Groq intelligence on top of Phase 1 without compromising Standard Mode privacy or independence.

### Milestones
1. **Groq Configuration & Consent Gate (Planned):**
   - Mode toggle (`Standard Mode` default vs `AI Intelligence`).
   - Personal Groq API key configuration (BYOK, no shared Ghanex key).
   - Explicit user consent prompt before any JSON leaves the browser.
2. **AI Service Layer (Planned):**
   - Groq API client in `src/services/` with structured prompt builders and error handling.
   - Evaluate whether a lightweight stateless local proxy (`server/`) is needed later (deferred until implementation).
3. **Six AI Capabilities (Planned):**
   - AI Error Explainer
   - Smart JSON Repair (with diff/preview and Apply/Reject)
   - JSON Structure Understanding
   - JSON Schema Generator
   - Data Quality Analysis
   - API Response Explainer
4. **AI Response Validation & Safety (Planned):**
   - Run local `validateJson()` on every AI-generated JSON repair or schema before allowing **Apply**.
   - Guarantee original input is never silently overwritten.
5. **Testing & Integration (Planned):**
   - Unit tests with mocked Groq responses for prompt formatting, response parsing, and local validation gates.
   - End-to-end UI acceptance checks for consent, Apply/Reject, and error states.
