# Data Flow — JSON Doctor

This document describes how data moves through JSON Doctor in **Phase 1 (100% local browser memory)** and **Phase 2 (planned, opt-in external Groq API)**.

---

## 1. Phase 1 vs Phase 2 Boundary

- **Local Processing (Phase 1 — Implemented):** All input text, uploaded `.json` files, validation results, diagnostics, statistics, formatted output, and downloaded files remain strictly inside the user's browser memory.
- **External AI Processing (Phase 2 — Planned):** Only triggered when the user enables AI Intelligence, supplies a personal Groq API key, selects an AI feature, and explicitly approves sending the payload to Groq.

```mermaid
flowchart LR
    subgraph Local["100% Local Browser Memory (Phase 1)"]
        Input["Input JSON (Type / Paste / Upload)"]
        Validate["validateJson()"]
        Format["formatJson() / minifyJson()"]
        Stats["Diagnostics & Statistics"]
        Output["Output Pane / Copy / Download"]
    end

    subgraph External["External AI (Phase 2 - Planned, Opt-In)"]
        Consent["Explicit User Consent Gate"]
        Groq["Groq API"]
        LocalCheck["Local validateJson() Gate"]
        Preview["Preview: Apply or Reject"]
    end

    Input --> Validate
    Validate --> Stats
    Input --> Format --> Output
    Input -.->|"Opt-in only"| Consent -.-> Groq -.-> LocalCheck -.-> Preview
    Preview -.->|"Apply (explicit)"| Input
```

---

## 2. Phase 1 Flows (Implemented)

### 2.1 User Input Flow
1. User types or pastes text into the **Input JSON** `<textarea>`, clicks **Valid Sample** / **Broken Sample**, or uploads a file via `<input type="file">`.
2. For file upload, `FileReader.readAsText(file)` reads the file locally in browser memory and updates `input` state while clearing stale `output`.
3. No file bytes are uploaded to any server.

### 2.2 JSON Validation & Diagnostics Flow
1. React `useMemo` invokes `validateJson(input)` whenever `input` changes.
2. If valid, `validation.valid` is `true` and `validation.stats` is rendered in the green status banner.
3. If invalid, `validation.valid` is `false` and `validation.error` (`line`, `column`, `message`, `hint`, `snippet`) is rendered in the red diagnostics panel.

### 2.3 Formatting & Minification Flow
1. User selects indentation (`2`, `4`, or `tab`) and optional **Sort keys**.
2. Clicking **Format** calls `formatJson(input, { indent, sortKeys })`. If `res.ok`, `output` state is updated; otherwise `output` is cleared.
3. Clicking **Minify** calls `minifyJson(input)`. If `res.ok`, `output` state is updated; otherwise `output` is cleared.
4. Original `input` is never overwritten by **Format** or **Minify**.

### 2.4 Statistics Generation Flow
1. Computed locally during `validateJson(input)`.
2. Produces `rootType`, `rawBytes`, `minifiedBytes`, `savingsPercent`, `keys`, and `maxDepth` for display in the status banner.

### 2.5 Copy & Download Flow
1. **Copy:** Copies `output` (or `input` if `output` is empty and `input` is valid) to the system clipboard via `navigator.clipboard.writeText(...)`.
2. **Download:** Creates an in-memory `Blob` (`application/json;charset=utf-8`) from `output || input`, generates a temporary object URL (`URL.createObjectURL`), triggers download as `formatted.json`, and immediately revokes the URL (`URL.revokeObjectURL`).

---

## 3. Phase 2 Flows (Planned — Not Yet Implemented)

### 3.1 AI Request Flow
1. User switches to **AI Intelligence** mode and enters a personal Groq API key.
2. User selects an AI capability (e.g., Error Explainer, Smart JSON Repair, Schema Generator).
3. Application presents a consent confirmation showing that the current JSON payload will be sent to Groq.
4. Only after explicit approval does the AI service build a prompt and send the request to Groq.

### 3.2 Groq Response Flow
1. The AI service receives the Groq response and parses structured/text output.
2. Errors (invalid API key, network failure, rate limit, malformed AI response) are surfaced cleanly without altering `input` or `output`.

### 3.3 AI Repair Preview & Acceptance Flow
1. For **Smart JSON Repair** (or **JSON Schema Generator**), any JSON returned by Groq is first passed through local `validateJson()`.
2. The proposed JSON is shown in a side-by-side preview or diff alongside its local validation status.
3. The user explicitly clicks **Apply** (to update `input` or `output`) or **Reject** (to discard the suggestion). Original JSON is never silently overwritten.
