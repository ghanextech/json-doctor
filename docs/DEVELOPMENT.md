# Development Guide — JSON Doctor

## 1. Prerequisites

- **Node.js:** 20+ (recommended)
- **npm:** Included with Node.js
- **Git:** For cloning and branch management
- **Modern Browser:** Chrome, Edge, Firefox, or Safari for local UI testing

---

## 2. Repository Setup & Local Commands

Clone and install dependencies:

```bash
git clone https://github.com/ghanextech/json-doctor.git
cd json-doctor
npm install
```

### Available `package.json` Scripts

| Command | Script | Purpose |
|---|---|---|
| `npm run dev` | `vite` | Start the Vite local development server |
| `npm test` | `vitest run` | Run the Vitest unit test suite |
| `npm run build` | `tsc && vite build` | Type-check with TypeScript and build production assets |
| `npm run preview` | `vite preview` | Preview the production build locally |

> **Note:** Keep the existing `package-lock.json`. Do not upgrade or add dependencies (such as Groq SDKs) without an agreed issue and architecture review.

---

## 3. Branch, Commit & Pull Request Workflow

### Branch Naming Convention
- `feat/<short-description>` — new feature or enhancement
- `fix/<short-description>` — bug fix
- `docs/<short-description>` — documentation-only changes
- `refactor/<short-description>` — internal restructuring without behavior changes
- `test/<short-description>` — tests or synthetic fixtures

### Commit Conventions
Follow Conventional Commits:
- `feat:` new functionality
- `fix:` bug fix
- `docs:` documentation updates
- `test:` tests or fixtures
- `refactor:` internal restructuring
- `build:` dependencies or tooling

### Pull Request Workflow
1. Create a focused branch from `main`.
2. Make small, well-scoped changes.
3. Run `npm test` and `npm run build` locally before opening a PR.
4. Open a PR referencing the relevant GitHub issue, summarizing what changed, why, and how it was tested.
5. Never commit `.env` files, API keys, secrets, or real user/customer payloads.

---

## 4. Code Organization Rules

1. **Preserve Phase 1 Independence:** Standard Mode (`src/parser/jsonDoctor.ts` / future `src/core/`) must never import from Phase 2 AI modules (`src/features/intelligence/`, `src/services/`).
2. **Keep Logic Separate from UI:** Parsing, formatting, diagnostics, and statistics belong in pure TypeScript modules testable in Node (`vitest`), not inside React components.
3. **Avoid Duplicate Implementations:** Do not duplicate logic between `core/` and `features/`.
4. **No Empty Placeholder Files:** Only create directories/files when implementing them, or keep documentation-only plans in `docs/`.
5. **Preserve Originals:** Never silently overwrite user input; AI-suggested JSON must pass local `validateJson()` and require explicit user approval.

---

## 5. Planned Team Responsibilities

> These are planned ownership areas for Phase 1 and Phase 2 development.

### Yesha — Core Developer
- **Phase 1:** JSON processing logic, validation, formatting and minification, error diagnostics, statistics, and unit testing.
- **Phase 2:** Groq integration, AI service layer, prompt and response handling, and local AI response validation.

### Priyanka — Frontend Developer
- **Phase 1:** Editor UI, toolbar, input/output layout, diagnostics display, statistics display, and file operations UI.
- **Phase 2:** AI Intelligence interface, Groq settings (BYOK), AI result panel, and repair preview with Apply/Reject controls.

### Project Lead
- Architecture and shared TypeScript contracts.
- GitHub issue management and branch management.
- Code reviews, integration, testing, and acceptance sign-off.
