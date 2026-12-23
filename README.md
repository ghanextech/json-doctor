# JSON Doctor

> Format, validate, minify, and diagnose broken JSON with exact line and column error reporting.

**An open-source utility by [Ghanex Tech](https://github.com/ghanextech).**

![Project status](https://img.shields.io/badge/status-active-brightgreen) ![License](https://img.shields.io/badge/license-Apache--2.0-green) ![Contributions](https://img.shields.io/badge/contributions-welcome-brightgreen)

---

## 1. Project Vision

JSON Doctor aims to be a fast, trustworthy, local-first JSON workbench for developers, QA engineers, and students—combining instant zero-network browser diagnostics in **Standard Mode** with optional, user-controlled **AI Intelligence** in Phase 2.

---

## 2. Problem Statement

Developers frequently encounter malformed, minified, or deeply nested JSON payloads from APIs, logs, and configuration files. Finding a missing comma, trailing comma, unquoted key, or mismatched bracket by hand is tedious, while pasting sensitive payloads into arbitrary online formatters risks leaking API keys, tokens, or customer data.

---

## 3. How JSON Doctor Solves the Problem

- **Instant Local Diagnostics:** Validates JSON in browser memory as you type, pinpointing exact line/column numbers, a contextual code snippet, and a human-friendly syntax hint.
- **One-Click Formatting & Minification:** Beautifies JSON with configurable indentation (`2` spaces, `4` spaces, or `Tab`) and optional alphabetical key sorting, or minifies it with byte-savings statistics.
- **Zero-Network Standard Mode:** Nothing leaves your browser in Standard Mode—no backend, no database, and no login required.
- **Optional Phase 2 AI Assistance (Planned):** When explicitly enabled with your own Groq API key and consent, AI features will explain errors, suggest validated repairs, summarize structures, and generate schemas without ever silently overwriting your original JSON.

---

## 4. Two Development Phases

1. **Phase 1 — Standard Mode (100% Local, Implemented Baseline):** Core local validation, formatting, minification, diagnostics, statistics, and file operations. Works completely offline with zero AI or backend dependencies.
2. **Phase 2 — AI Intelligence (Optional Groq-Powered, Planned):** Opt-in, BYOK (Bring Your Own Key) AI capabilities layered on top of Phase 1.

---

## 5. Standard Mode Features (Phase 1)

| Feature | Description | Status |
|---|---|---|
| **JSON Validation** | Real-time syntax validation using native `JSON.parse` | Implemented |
| **Format JSON** | Beautify with `2` spaces, `4` spaces, or `Tab`, plus optional recursive key sorting | Implemented |
| **Minify JSON** | Strip whitespace and calculate compression savings | Implemented |
| **Error Diagnostics** | Exact line, column, parser message, code snippet, and syntax hint | Implemented |
| **JSON Statistics** | Raw bytes, minified bytes, savings %, key count, max depth, and root type | Implemented |
| **Copy & Download** | Upload `.json` files, copy to clipboard, download `formatted.json`, load samples | Implemented |
| **Web Worker Offloading** | Non-blocking processing for multi-megabyte payloads | Planned |

---

## 6. AI Intelligence Features (Phase 2 — Planned)

> **Note:** Phase 2 features are **planned** and are **not yet implemented**.

| Feature | Description | Status |
|---|---|---|
| **AI Error Explainer** | Explain JSON syntax errors in plain language | Planned |
| **Smart JSON Repair** | Suggest repairs in a preview/diff, validated locally before Apply/Reject | Planned |
| **JSON Structure Understanding** | Summarize complex nested JSON objects and arrays | Planned |
| **JSON Schema Generator** | Generate draft JSON Schema from sample JSON | Planned |
| **Data Quality Analysis** | Highlight missing, inconsistent, or suspicious values | Planned |
| **API Response Explainer** | Explain API payload fields, types, and relationships | Planned |

---

## 7. Technology Stack

| Technology | Purpose |
|---|---|
| **React 18 + TypeScript** | UI components and strict type-safe processing (`tsconfig.json`) |
| **Vite 6** | Development server and production bundler |
| **Tailwind CSS v4** | Utility-first styling (`@tailwindcss/vite`) |
| **Lucide React** | UI icons |
| **Native `JSON.parse` / `JSON.stringify`** | Zero-dependency, standards-compliant JSON engine |
| **Vitest** | Unit testing (`tests/**/*.test.ts`) |

---

## 8. Architecture Overview

- **Strict Two-Phase Separation:** Phase 1 Standard Mode never depends on Phase 2 AI modules or Groq.
- **Local Verification Gate:** All planned AI-generated JSON suggestions must pass local `validateJson()` before the user can apply them.
- **No Accounts or Database:** The product requires no login, user accounts, or persistent backend storage.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for module boundaries and Mermaid diagrams.

---

## 9. Privacy & Security Principles

- **100% Local by Default:** Standard Mode performs zero network requests and never uploads JSON payloads.
- **No Shared API Keys:** Phase 2 will use a user-supplied personal Groq API key (BYOK). No shared Ghanex key will ever be embedded in frontend code or committed to Git.
- **Explicit Consent & No Silent Overwrites:** Phase 2 will require explicit user approval before sending any payload to Groq and will never overwrite original JSON without user confirmation.

See [docs/SECURITY.md](docs/SECURITY.md), [SECURITY.md](SECURITY.md), and [PRIVACY.md](PRIVACY.md).

---

## 10. Project Folder Structure

```text
json-doctor/
├── src/
│   ├── main.tsx                 # Existing React entry point
│   ├── App.tsx                  # Existing Phase 1 UI & state
│   ├── index.css                # Tailwind CSS v4 entry
│   ├── parser/
│   │   └── jsonDoctor.ts        # Existing core validation, formatting, minification, stats
│   ├── app/                     # Planned: appState.ts, modeManager.ts
│   ├── components/              # Planned: extracted layout, editor, toolbar, status, common
│   ├── features/                # Planned: standard/ and intelligence/ feature modules
│   ├── core/                    # Planned: modularized parser, formatter, diagnostics, statistics, types
│   ├── services/                # Planned (Phase 2): Groq API client
│   └── workers/                 # Planned: Web Worker for large payloads
├── server/                      # Planned (Phase 2, optional): stateless local proxy if needed
├── tests/                       # Vitest unit tests
├── docs/
│   ├── ARCHITECTURE.md          # System & two-phase architecture
│   ├── REQUIREMENTS.md          # Functional & non-functional requirements (FR/NFR)
│   ├── DATA-FLOW.md             # Local vs external AI data flows
│   ├── SECURITY.md              # Privacy, BYOK, consent & validation policies
│   ├── DEVELOPMENT.md           # Setup, conventions & team ownership
│   ├── ROADMAP.md               # Phase 1 & Phase 2 milestones
│   └── PROJECT_BRIEF.md         # Original project brief
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── PRIVACY.md
├── SECURITY.md
├── LICENSE
└── README.md
```

> Planned folders above are documented for architectural clarity and will be created incrementally as features are implemented.

---

## 11. Local Installation & Development Commands

Requirements: **Node.js 20+** and **npm**.

```bash
git clone https://github.com/ghanextech/json-doctor.git
cd json-doctor
npm install
```

Start the development server:

```bash
npm run dev
```

---

## 12. Testing & Build Instructions

Run unit tests (Vitest):

```bash
npm test
```

Type-check and build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## 13. Development Roadmap

- **Phase 1:** Standard Mode baseline (implemented), modular UI/core refactor, Web Worker offloading, and expanded unit tests.
- **Phase 2:** Optional Groq BYOK configuration, consent gate, 6 AI Intelligence capabilities, and local validation of AI outputs.

See [docs/ROADMAP.md](docs/ROADMAP.md) for details.

---

## 14. Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) before opening a pull request.

---

## 15. License

Licensed under the [Apache License 2.0](LICENSE).
