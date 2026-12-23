# Requirements Specification — JSON Doctor

## 1. Product Objectives

JSON Doctor provides developers, QA engineers, and students with a fast, privacy-preserving workspace to validate, format, minify, and diagnose JSON documents locally in the browser, with an optional Phase 2 AI Intelligence mode for deeper analysis and repair suggestions.

---

## 2. Phase 1 Requirements — Standard Mode (100% Local)

> **Implementation Status:** Core Standard Mode capabilities are currently implemented in `src/App.tsx` and `src/parser/jsonDoctor.ts`. Items marked **Planned** represent future refinements.

### Functional Requirements

| ID | Requirement | Status | Acceptance Criteria |
|---|---|---|---|
| **FR-01** | **JSON Validation:** Validate JSON syntax in real time as the user types, pastes, or uploads a file. | Implemented | Valid input displays a success banner; invalid input displays an error diagnostics panel without crashing. |
| **FR-02** | **Format JSON:** Beautify valid JSON with configurable indentation (`2` spaces, `4` spaces, or `Tab`) and optional recursive alphabetical key sorting. | Implemented | Clicking **Format** renders formatted JSON in the Output pane using the selected indent and key-sorting options. |
| **FR-03** | **Minify JSON:** Strip all unnecessary whitespace from valid JSON. | Implemented | Clicking **Minify** outputs compact single-line JSON in the Output pane. |
| **FR-04** | **Error Diagnostics:** Report exact line number, column number, parser message, contextual code snippet, and a human-friendly syntax hint for invalid JSON. | Implemented | Invalid JSON displays line, column, message, hint, and snippet (when available) in the diagnostics panel. |
| **FR-05** | **JSON Statistics:** Compute and display root type, raw byte size, minified byte size, savings percentage, total key count, and maximum nesting depth. | Implemented | Valid JSON displays all six metrics in the status banner. |
| **FR-06** | **File Operations & Clipboard:** Support loading `.json` / text files via upload, copying output (or valid input) to clipboard, downloading `formatted.json`, loading valid/broken samples, and clearing editors. | Implemented | Upload populates Input JSON; Copy writes to clipboard with visual confirmation; Download saves a `.json` file; Clear resets Input and Output. |
| **FR-07** | **Non-Blocking Large Payload Processing:** Offload heavy parsing/formatting to a Web Worker so large JSON files do not freeze the UI thread. | Planned | Payloads up to multi-megabyte scale remain responsive without blocking user input. |

### Phase 1 User Workflow

1. Open JSON Doctor in the browser (Standard Mode is active by default).
2. Paste, type, load a sample, or upload a `.json` file into **Input JSON**.
3. Review real-time validation status, statistics, or line/column error diagnostics.
4. Click **Format** (with indent / key-sorting options) or **Minify**.
5. Click **Copy** or **Download** to export the result.

---

## 3. Phase 2 Requirements — AI Intelligence (Planned, Optional)

> **Implementation Status:** All Phase 2 requirements are **Planned** and not yet implemented.

### Functional Requirements

| ID | Requirement | Status | Acceptance Criteria |
|---|---|---|---|
| **FR-08** | **Opt-In Mode & BYOK Configuration:** Allow users to enable AI Intelligence and configure their personal Groq API key locally. | Planned | Standard Mode remains default; AI features stay disabled until enabled and a user-supplied key is configured. |
| **FR-09** | **Explicit Data-Sharing Consent:** Require explicit user approval before transmitting any JSON payload to the Groq API. | Planned | No JSON leaves the browser without an explicit consent action from the user. |
| **FR-10** | **AI Error Explainer:** Explain syntax errors in plain, beginner-friendly language. | Planned | Displays a clear explanation alongside the local line/column diagnostic. |
| **FR-11** | **Smart JSON Repair:** Suggest corrected JSON in a reviewable preview/diff without overwriting the original input. | Planned | User can inspect the suggested fix, verify it passes local validation, and choose **Apply** or **Reject**. |
| **FR-12** | **JSON Structure Understanding:** Summarize complex nested JSON hierarchies, arrays, and key groupings. | Planned | Produces a structured human-readable summary of the payload. |
| **FR-13** | **JSON Schema Generator:** Generate a draft JSON Schema from valid JSON input. | Planned | Generated schema is valid JSON and can be copied or downloaded. |
| **FR-14** | **Data Quality Analysis:** Identify missing, inconsistent, null, or suspicious values across objects/arrays. | Planned | Reports anomalies with field paths without mutating the original JSON. |
| **FR-15** | **API Response Explainer:** Explain API response fields, status/metadata patterns, and object relationships. | Planned | Produces a field-by-field explanation suitable for debugging APIs. |

### Phase 2 User Workflow

1. Enable **AI Intelligence** mode.
2. Configure a personal Groq API key (BYOK).
3. Select one of the six AI capabilities.
4. Review and approve the data-sharing consent prompt.
5. Inspect the AI response (validated locally if it contains JSON).
6. Explicitly **Apply** or **Reject** any suggested changes.

---

## 4. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| **NFR-01** | **Privacy & Local-First** | Standard Mode must perform 100% of parsing, formatting, minifying, diagnostics, and statistics locally in the browser with zero network requests. |
| **NFR-02** | **Independence** | Phase 1 must have zero compile-time or runtime dependency on Phase 2 or Groq. |
| **NFR-03** | **Security** | No shared Ghanex Groq API key may be embedded in frontend code or committed to Git. AI-generated JSON must be validated locally before application. |
| **NFR-04** | **Data Integrity** | Original user input must never be silently overwritten by formatting, minification, or AI suggestions. |
| **NFR-05** | **Performance** | Typical API payloads (< 1 MB) should validate and format imperceptibly (< 100 ms); larger payloads should be handled via Web Workers in a future update. |
| **NFR-06** | **Browser Compatibility** | Must run in modern evergreen desktop and mobile browsers (Chrome, Edge, Firefox, Safari) supporting ES2022, FileReader, Blob, and Clipboard APIs. |
| **NFR-07** | **Error Handling** | Malformed JSON, empty input, oversized files, and (in Phase 2) invalid API keys or network/rate-limit errors must fail gracefully with actionable user messages. |
| **NFR-08** | **No Account / No Database** | The product must remain usable without user accounts, login flows, or persistent server-side databases. |
