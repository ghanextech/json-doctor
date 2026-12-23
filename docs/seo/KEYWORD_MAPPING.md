# Keyword-to-Page Mapping — JSON Doctor

> **Note:** No fabricated search volume, keyword difficulty, or ranking numbers are included. Mapping is based on developer search intent and actual implemented tool capabilities.

---

## 1. Primary Intent Mapping (Zero Cannibalization)

| Target Page / Route | Search Intent | Primary Keyword | Secondary Keywords | Related Developer Questions |
|---|---|---|---|---|
| `/` (Home) | Navigational / Overview | `json developer tools` | `browser json workspace`, `open source json tools` | What does JSON Doctor do? Is my JSON processed locally? |
| `/tools/json-validator` | Transactional (Tool) | `json validator online` | `check json syntax`, `validate json locally` | How do I check if JSON is valid without uploading it? |
| `/tools/json-formatter` | Transactional (Tool) | `json formatter` | `json beautifier`, `format json online` | How do I format minified JSON with 2 or 4 spaces? |
| `/tools/json-error-analyzer` | Transactional / Debugging | `json error checker` | `find json syntax error line`, `json parse error` | Why does JSON.parse fail on trailing commas? |
| `/tools/json-pretty-print` | Transactional (Tool) | `json pretty print` | `indent json`, `pretty print json` | How do I pretty-print compact API responses? |
| `/tools/json-minify` | Transactional (Tool) | `json minifier` | `compress json`, `strip json whitespace` | How much space does minifying JSON save? |
| `/tools/json-sort` | Transactional (Tool) | `sort json keys` | `alphabetize json`, `deterministic json` | How do I sort JSON keys for cleaner git diffs? |
| `/tools/json-size-analyzer` | Transactional / Diagnostic | `json size analyzer` | `json key count`, `json nesting depth` | How many keys and levels deep is my JSON payload? |
| `/categories/validators-formatters` | Category Discovery | `json validators and formatters` | `json lint and format tools` | Which tools validate and format JSON? |
| `/categories/view-query` | Category Discovery | `json viewer and query tools` | `inspect json structure` | How can I inspect JSON payload metrics? |
| `/categories/data-converters` | Category Discovery (Planned) | `json data converters` | `json to csv`, `json to yaml` | Which data formats are planned for conversion? |
| `/categories/code-generators` | Category Discovery (Planned) | `json schema and code generators` | `json to typescript`, `json schema` | What code generators are on the roadmap? |
| `/categories/developer-workflows` | Category Discovery (Planned) | `json developer workflow tools` | `jwt decoder`, `jsonc to json` | What workflow utilities are planned? |
| `/explore` | Informational (Guides + Directory) | `json syntax and formatting guide` | `common json errors`, `json data types` | What are the most common JSON syntax mistakes? |
| `/about` | Navigational / Trust | `about json doctor ghanex open` | `ghanex tech open source` | Who maintains JSON Doctor? |

---

## 2. Planned Keywords (Deferred Until Implemented)

Keywords such as `json repair tool`, `json editor online`, `json compare`, `json to csv converter`, `csv to json converter`, `json to yaml converter`, and `json schema generator` correspond to tools currently marked **Coming Soon** in `src/data/toolsRegistry.ts`. Their routes are marked `noindex, follow` until real implementations ship.
