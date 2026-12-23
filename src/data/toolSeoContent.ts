import type { ToolCategoryId } from "./toolsRegistry";

export interface ImplementedToolContent {
  seoTitle: string;
  metaDescription: string;
  whatItDoes: string;
  whenNeeded: string[];
  howToUse: string[];
  exampleInput: string;
  exampleOutput: string;
  availableSettings: string[];
  limitations: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedToolIds: string[];
}

export interface CategorySeoContent {
  seoTitle: string;
  metaDescription: string;
  overview: string;
  problemsAddressed: string[];
  useCases: string[];
  relatedCategories: ToolCategoryId[];
}

export interface DeveloperGuide {
  id: string;
  title: string;
  summary: string;
  body: string[];
  codeExample?: string;
  relatedToolId: string;
  relatedToolLabel: string;
}

export const CATEGORY_SEO_CONTENT: Record<ToolCategoryId, CategorySeoContent> = {
  "validators-formatters": {
    seoTitle: "JSON Validators & Formatters — JSON Doctor",
    metaDescription:
      "Validate JSON syntax, inspect exact line and column errors, pretty-print, minify, and sort object keys in your browser.",
    overview:
      "Validators and formatters are the core daily tools for checking whether a JSON payload is syntactically valid and turning compact or messy text into readable output.",
    problemsAddressed: [
      "Trailing commas left behind after editing config files by hand.",
      "Single quotes or unquoted keys copied from JavaScript objects or logs.",
      "Dense single-line API responses that are hard to read in terminal output.",
      "Noisy git diffs caused by inconsistent object key ordering.",
    ],
    useCases: [
      "Verifying package.json, tsconfig.json, or REST payloads before committing or deploying.",
      "Debugging webhook bodies and third-party API responses locally.",
      "Compressing large JSON fixtures before embedding them in tests or HTTP requests.",
    ],
    relatedCategories: ["view-query", "code-generators"],
  },
  "view-query": {
    seoTitle: "JSON View & Query Tools — JSON Doctor",
    metaDescription:
      "Inspect JSON payload size, byte savings, key counts, nesting depth, and structural metrics locally in the browser.",
    overview:
      "View and query tools help you understand what is inside a JSON document—how deep it nests, how many keys and containers it holds, and where the payload weight sits.",
    problemsAddressed: [
      "Unexpectedly large API responses slowing down frontend rendering or exceeding gateway limits.",
      "Deeply nested objects that are difficult to trace by scrolling raw text.",
      "Checking whether a payload is mostly empty containers or repetitive arrays.",
    ],
    useCases: [
      "Auditing API response weight and minification savings before enabling compression.",
      "Checking maximum nesting depth and key counts on unfamiliar webhook payloads.",
      "Comparing structural metrics before and after refactoring a response shape.",
    ],
    relatedCategories: ["validators-formatters", "data-converters"],
  },
  "data-converters": {
    seoTitle: "JSON Data Converters — JSON Doctor",
    metaDescription:
      "Planned converters for moving data between JSON, CSV, Excel, YAML, TOML, XML, SQL, Markdown, and environment files.",
    overview:
      "Data converters bridge JSON with tabular spreadsheets, configuration formats, and database exports. Tools in this category are scheduled for local browser implementation.",
    problemsAddressed: [
      "Turning JSON API arrays into CSV or Excel sheets for QA and reporting.",
      "Converting YAML or TOML configs into strict JSON for schema validation.",
      "Extracting structured JSON from .env files, query strings, or SQL exports.",
    ],
    useCases: [
      "Exporting test fixtures to Markdown tables for pull request documentation.",
      "Preparing Kubernetes or CI configuration conversions without CLI scripts.",
    ],
    relatedCategories: ["validators-formatters", "code-generators"],
  },
  "code-generators": {
    seoTitle: "JSON Code & Schema Generators — JSON Doctor",
    metaDescription:
      "Planned generators for TypeScript interfaces, Zod schemas, Pydantic models, Go structs, and JSON Schema definitions.",
    overview:
      "Code and schema generators turn representative JSON payloads into typed models and validation contracts across backend and frontend languages.",
    problemsAddressed: [
      "Writing repetitive TypeScript interfaces or Pydantic models by hand from API docs.",
      "Drafting JSON Schema Draft-07 or 2020-12 rules for request validation.",
      "Keeping client types aligned with evolving backend payloads.",
    ],
    useCases: [
      "Bootstrapping TypeScript or Zod types from a captured REST response.",
      "Generating DTOs for Go, Rust, Python, Java, or C# services.",
    ],
    relatedCategories: ["validators-formatters", "developer-workflows"],
  },
  "developer-workflows": {
    seoTitle: "JSON Developer & Workflow Tools — JSON Doctor",
    metaDescription:
      "Planned workflow utilities for JWT inspection, JSONC stripping, Base64 encoding, log extraction, and RFC 6902 patches.",
    overview:
      "Workflow utilities handle the everyday glue tasks around JSON—decoding JWT claims, stripping comments from JSONC configs, extracting JSON lines from server logs, and testing patches.",
    problemsAddressed: [
      "Inspecting JWT headers and expiration claims without sending tokens to external sites.",
      "Cleaning comments and trailing commas out of VS Code or TypeScript JSONC configs.",
      "Pulling valid JSON objects out of noisy container logs.",
    ],
    useCases: [
      "Local token debugging during OAuth or session troubleshooting.",
      "Auditing i18n translation files for missing keys.",
    ],
    relatedCategories: ["validators-formatters", "view-query"],
  },
};

export const IMPLEMENTED_TOOL_SEO: Record<string, ImplementedToolContent> = {
  "json-validator": {
    seoTitle: "JSON Validator Online — Check Syntax & Line Errors | JSON Doctor",
    metaDescription:
      "Validate JSON syntax locally in your browser. Get exact line and column numbers, code snippets, and practical hints without uploading data.",
    whatItDoes:
      "Checks whether your input conforms to standard JSON syntax using the browser's native JSON.parse engine, then reports either structural statistics or the exact line and column of the first syntax error.",
    whenNeeded: [
      "An API client or webhook returns a 400 error and you need to verify the request body.",
      "You edited a config file manually and want to catch a missing comma or extra brace before running a build.",
      "You are working with sensitive payloads that should not be pasted into third-party servers.",
    ],
    howToUse: [
      "Paste JSON into the Input JSON editor or click Upload to load a .json file.",
      "Validation runs automatically as you type—no extra submit button required.",
      "If valid, review the green status bar with root type, byte sizes, and structural counts.",
      "If invalid, check the red diagnostics panel for the line, column, snippet, and suggested fix.",
    ],
    exampleInput: `{
  "service": "billing-api",
  "retries": 3,
}`,
    exampleOutput: `Syntax Error at Line 4, Column 1
Hint: Remove the trailing comma before the closing brace.`,
    availableSettings: [
      "Real-time validation as you type (always enabled).",
      "Sample loaders (Valid Sample and Broken Sample) for quick testing.",
    ],
    limitations: [
      "Follows strict RFC 8259 JSON rules: comments (// or /* */), trailing commas, and single-quoted strings are reported as errors.",
      "Very large files (tens of megabytes) run on the main thread until Web Worker offloading is added.",
    ],
    faqs: [
      {
        question: "Does JSON Validator upload my JSON to a server?",
        answer:
          "No. In Phase 1 Standard Mode, parsing and diagnostics run in your browser memory using native JSON.parse.",
      },
      {
        question: "Why does it flag comments or trailing commas?",
        answer:
          "Standard JSON does not allow comments or trailing commas, even though formats like JSONC or JavaScript object literals do.",
      },
    ],
    relatedToolIds: ["json-error-analyzer", "json-formatter", "json-size-analyzer"],
  },
  "json-formatter": {
    seoTitle: "JSON Formatter & Beautifier — Pretty Print & Sort Keys | JSON Doctor",
    metaDescription:
      "Format and beautify raw or minified JSON with 2-space, 4-space, or tab indentation and optional alphabetical key sorting locally.",
    whatItDoes:
      "Parses valid JSON and re-serializes it with consistent indentation and optional recursive alphabetical key sorting, leaving your original input untouched in the left pane.",
    whenNeeded: [
      "You copied a single-line JSON log entry and need to read nested arrays and objects.",
      "You want uniform 2-space or 4-space formatting before committing a fixture file.",
      "You need sorted object keys to compare two JSON payloads cleanly.",
    ],
    howToUse: [
      "Paste or upload your JSON into the Input JSON editor.",
      "Choose 2 spaces, 4 spaces, or Tab in the right-hand Configuration panel.",
      "Optionally toggle Sort Keys for recursive alphabetical ordering.",
      "Click Format, then Copy or Download the output.",
    ],
    exampleInput: `{"z":1,"a":{"d":4,"b":2}}`,
    exampleOutput: `{
  "a": {
    "b": 2,
    "d": 4
  },
  "z": 1
}`,
    availableSettings: [
      "Indentation: 2 spaces, 4 spaces, or Tab (\\t).",
      "Sort Keys: Recursively sort object keys alphabetically (UTF-16 order).",
    ],
    limitations: [
      "Input must be valid JSON before formatting can produce output.",
      "JavaScript number precision applies to integers larger than Number.MAX_SAFE_INTEGER.",
    ],
    faqs: [
      {
        question: "Does formatting overwrite my original input?",
        answer:
          "No. Formatted JSON is written to the separate Output pane so your original input remains intact.",
      },
      {
        question: "Does Sort Keys affect array order?",
        answer:
          "No. Array element order is preserved; only object property keys are sorted recursively.",
      },
    ],
    relatedToolIds: ["json-pretty-print", "json-sort", "json-minify"],
  },
  "json-error-analyzer": {
    seoTitle: "JSON Error Analyzer — Pinpoint Syntax Mistakes | JSON Doctor",
    metaDescription:
      "Diagnose broken JSON with exact line and column numbers, contextual code snippets, and plain-English syntax hints in your browser.",
    whatItDoes:
      "Inspects invalid JSON to locate the offending line and column, renders a focused code snippet pointing at the error, and infers a practical hint for common mistakes.",
    whenNeeded: [
      "A runtime error like 'Unexpected token' does not tell you which line actually broke.",
      "You have a large JSON file with a missing quote, unclosed bracket, or stray trailing comma.",
    ],
    howToUse: [
      "Paste the broken JSON into Input JSON (or click Broken Sample to test).",
      "Read the Syntax Error banner for the exact line and column.",
      "Use the Diagnostic Hint and code snippet to fix the issue in the input editor.",
    ],
    exampleInput: `{
  "users": [
    { "id": 1, "name": "Ada" },
  ]
}`,
    exampleOutput: `Ln 3 : Col 33 — Trailing comma in array before closing bracket ]`,
    availableSettings: [
      "Automatic real-time diagnostics on every edit.",
    ],
    limitations: [
      "Reports the first syntax error encountered by the parser; once fixed, any subsequent error is shown immediately.",
    ],
    faqs: [
      {
        question: "How accurate are the line and column numbers?",
        answer:
          "They are computed directly from the parser's character offset and a lightweight structural scan when the runtime omits an offset.",
      },
    ],
    relatedToolIds: ["json-validator", "json-formatter", "json-size-analyzer"],
  },
  "json-pretty-print": {
    seoTitle: "JSON Pretty Print — Readable Indentation in Browser | JSON Doctor",
    metaDescription:
      "Pretty-print compact JSON with 2-space, 4-space, or tab indentation locally in your browser.",
    whatItDoes:
      "Formats valid single-line or inconsistently spaced JSON into cleanly indented lines using your chosen whitespace style.",
    whenNeeded: [
      "Inspecting minified network responses copied from browser DevTools.",
      "Preparing readable JSON snippets for bug reports or documentation.",
    ],
    howToUse: [
      "Paste compact JSON into Input JSON.",
      "Select 2 spaces, 4 spaces, or Tab in Configuration.",
      "Click Format and copy or download the pretty-printed result.",
    ],
    exampleInput: `{"ok":true,"items":[1,2,3]}`,
    exampleOutput: `{
  "ok": true,
  "items": [
    1,
    2,
    3
  ]
}`,
    availableSettings: [
      "Indentation: 2 spaces, 4 spaces, or Tab.",
      "Optional Sort Keys toggle.",
    ],
    limitations: [
      "Requires syntactically valid JSON input.",
    ],
    faqs: [
      {
        question: "What is the difference between JSON Pretty Print and JSON Formatter?",
        answer:
          "Both use the same local formatting engine; Pretty Print focuses on quick readable indentation.",
      },
    ],
    relatedToolIds: ["json-formatter", "json-minify", "json-validator"],
  },
  "json-minify": {
    seoTitle: "JSON Minify & Compress — Strip Whitespace & Check Savings | JSON Doctor",
    metaDescription:
      "Minify JSON by removing whitespace and line breaks, and see exact raw vs minified byte savings locally.",
    whatItDoes:
      "Removes all unnecessary spaces, tabs, and newlines from valid JSON and reports the exact raw bytes, minified bytes, and percentage saved.",
    whenNeeded: [
      "Reducing payload size before storing JSON in environment variables or test fixtures.",
      "Measuring how much whitespace overhead an API response carries.",
    ],
    howToUse: [
      "Paste formatted JSON into Input JSON.",
      "Click Minify in the toolbar.",
      "Check the status bar for byte savings and copy or download the compact output.",
    ],
    exampleInput: `{
  "active": true,
  "count": 42
}`,
    exampleOutput: `{"active":true,"count":42}`,
    availableSettings: [
      "Validation status and byte-savings readout in the Configuration panel.",
    ],
    limitations: [
      "Whitespace inside string values is preserved as required by the JSON specification.",
    ],
    faqs: [
      {
        question: "Does minifying change any data values?",
        answer:
          "No. Only insignificant whitespace outside strings is removed.",
      },
    ],
    relatedToolIds: ["json-size-analyzer", "json-formatter", "json-validator"],
  },
  "json-sort": {
    seoTitle: "JSON Sort Keys — Alphabetical Key Ordering | JSON Doctor",
    metaDescription:
      "Sort JSON object keys alphabetically and recursively for clean git diffs and deterministic output.",
    whatItDoes:
      "Walks every object in your JSON document recursively and orders its keys alphabetically while preserving array item order.",
    whenNeeded: [
      "Comparing two JSON files in git diff without noise from reordered keys.",
      "Standardizing i18n locale files or configuration objects.",
    ],
    howToUse: [
      "Paste JSON into Input JSON.",
      "Click Sort Keys in the toolbar (or toggle Sort Keys in Configuration and click Format).",
      "Copy or download the deterministically ordered JSON.",
    ],
    exampleInput: `{"version":"1.0","name":"app","author":"ghanex"}`,
    exampleOutput: `{
  "author": "ghanex",
  "name": "app",
  "version": "1.0"
}`,
    availableSettings: [
      "Indentation (2 spaces, 4 spaces, or Tab).",
      "Sort Keys toggle.",
    ],
    limitations: [
      "Sorting uses deterministic UTF-16 code unit order.",
    ],
    faqs: [
      {
        question: "Are nested objects sorted too?",
        answer:
          "Yes, key sorting applies recursively to all nested objects, including objects inside arrays.",
      },
    ],
    relatedToolIds: ["json-formatter", "json-validator", "json-size-analyzer"],
  },
  "json-size-analyzer": {
    seoTitle: "JSON Size Analyzer — Byte Size, Depth & Structure Stats | JSON Doctor",
    metaDescription:
      "Inspect JSON raw bytes, minified bytes, savings percentage, key count, max depth, and value type counts locally.",
    whatItDoes:
      "Traverses your parsed JSON document to count keys, maximum nesting depth, total values, objects, arrays, strings, numbers, booleans, nulls, max array length, max object size, and empty containers.",
    whenNeeded: [
      "Checking whether a payload is too large or deeply nested for a mobile client or API limit.",
      "Auditing structural complexity of third-party API responses.",
    ],
    howToUse: [
      "Paste or upload any valid JSON document.",
      "Review the structural metrics bar and Configuration summary immediately.",
    ],
    exampleInput: `{"items":[1,2,3],"meta":{"empty":{}}}`,
    exampleOutput: `Keys: 3 · Depth: 2 · Values: 7 · Objects: 3 · Arrays: 1 · Empty: 1`,
    availableSettings: [
      "Automatic real-time structural analysis on valid JSON.",
    ],
    limitations: [
      "Structural metrics require valid JSON input.",
    ],
    faqs: [
      {
        question: "How is byte size calculated?",
        answer:
          "Raw and minified sizes are measured in UTF-8 bytes using TextEncoder.",
      },
    ],
    relatedToolIds: ["json-minify", "json-validator", "json-formatter"],
  },
};

export const EXPLORE_GUIDES: DeveloperGuide[] = [
  {
    id: "json-syntax-errors",
    title: "Common JSON Syntax Errors (and How to Spot Them)",
    summary:
      "Why trailing commas, single quotes, and unquoted keys break strict JSON parsers.",
    body: [
      "Strict JSON (RFC 8259) is stricter than JavaScript object literals. Every object key and string value must use double quotes, trailing commas are not allowed after the last item in an object or array, and comments are invalid.",
      "When a parser fails, the reported line is often one line after the real mistake—for example, a missing comma on line 4 usually triggers an error on line 5.",
    ],
    codeExample: `// Invalid (trailing comma + single quotes)
{ 'name': 'json-doctor', }

// Valid RFC 8259 JSON
{ "name": "json-doctor" }`,
    relatedToolId: "json-error-analyzer",
    relatedToolLabel: "Open JSON Error Analyzer",
  },
  {
    id: "formatting-vs-minifying",
    title: "Formatting vs. Minifying JSON",
    summary:
      "When to pretty-print with indentation and when to strip whitespace for transport.",
    body: [
      "Formatted JSON adds indentation (typically 2 or 4 spaces) so humans can read nested structures and review diffs in pull requests. Minified JSON removes all non-string whitespace to reduce byte size.",
      "Combining indentation with recursive key sorting keeps config files and test fixtures deterministic across commits.",
    ],
    relatedToolId: "json-formatter",
    relatedToolLabel: "Open JSON Formatter",
  },
  {
    id: "json-data-types",
    title: "JSON Data Types, Objects & Arrays",
    summary:
      "A quick reference for the six valid JSON value types and container nesting.",
    body: [
      "JSON supports six value types: string, number, boolean (true/false), null, object ({ ... }), and array ([ ... ]). Dates, undefined, NaN, and functions are not valid JSON values.",
      "Understanding container counts and maximum nesting depth helps keep API responses predictable and easy to deserialize in typed languages.",
    ],
    relatedToolId: "json-size-analyzer",
    relatedToolLabel: "Open JSON Size Analyzer",
  },
  {
    id: "debugging-api-responses",
    title: "Debugging API Payloads Locally",
    summary:
      "Why sensitive tokens, customer records, and internal payloads belong in local tools.",
    body: [
      "API responses often contain bearer tokens, internal hostnames, or customer identifiers. Running validation, formatting, and minification locally in browser memory avoids leaking payloads to third-party servers.",
    ],
    relatedToolId: "json-validator",
    relatedToolLabel: "Open JSON Validator",
  },
];
