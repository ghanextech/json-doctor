# Security & Privacy Architecture — JSON Doctor

> **Status Note:** This document covers both the **currently implemented Phase 1 privacy guarantees** and the **planned Phase 2 security controls**. Planned Phase 2 controls (such as Groq BYOK handling and optional local proxy) are design requirements and are not yet implemented. See also the root [SECURITY.md](../SECURITY.md) and [PRIVACY.md](../PRIVACY.md).

---

## 1. Standard Mode Privacy (Implemented)

- **100% Local Processing:** All JSON parsing, validation, formatting, minification, diagnostics, and statistics run strictly in browser memory.
- **Zero Automatic Uploads:** JSON Doctor never transmits user payloads, uploaded files, or diagnostics to any external server in Standard Mode.
- **No Telemetry on User Content:** Input payloads, keys, and error snippets are never logged to external analytics or error-tracking services.

---

## 2. Phase 2 Groq API Key Handling (Planned)

### 2.1 No Shared Ghanex API Key
- **Strict Rule:** A shared Ghanex Groq API key must **never** be hardcoded, bundled into frontend assets, or committed to Git.
- **BYOK (Bring Your Own Key):** Users provide their own personal Groq API key to use Phase 2 features.

### 2.2 API Key Exposure Risks & Mitigations
- **Browser-Side Risk:** Any key stored in browser memory or `localStorage`/`sessionStorage` is accessible to scripts running on the same origin (XSS risk) and visible in browser DevTools network requests.
- **Planned Mitigations:**
  - Default to in-memory or session-scoped storage with an explicit **Clear Key** control.
  - Never log or display the full API key in UI, console logs, or error reports.
  - Sanitize all rendered text (React's default escaping; avoid `dangerouslySetInnerHTML` for AI responses).
  - If an optional local proxy (`server/`) is introduced in Phase 2, keep keys out of client bundles and enforce strict CORS and request-size limits. (No proxy is implemented today.)

---

## 3. User Consent Before External Transmission (Planned)

- **Opt-In Only:** AI Intelligence is disabled by default.
- **Explicit Consent Gate:** Before any JSON payload is sent to Groq, the UI must clearly inform the user what data is leaving the browser and require an explicit approval action.
- **Sensitive Payload Warning:** Remind users not to send secrets, credentials, PII, or regulated production data to external AI APIs.

---

## 4. AI Response Validation & Original Data Preservation (Planned)

- **Local Validation Gate:** Every AI-suggested JSON repair or generated JSON Schema must be validated locally via `validateJson()` before it can be applied.
- **No Silent Overwrites:** AI suggestions must be presented in a reviewable preview/diff. Original user JSON is only updated when the user explicitly clicks **Apply**.

---

## 5. Secrets, Git Hygiene & Logging Policy

- **No Secrets in Git:** Never commit `.env` files, API keys, tokens, or real customer/production JSON payloads.
- **Synthetic Fixtures Only:** All unit tests, integration tests, and documentation examples must use synthetic data.
- **Error & Logging Policy:** Error messages and logs must never echo raw API keys or sensitive user payloads.
