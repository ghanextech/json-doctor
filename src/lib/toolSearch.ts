import type { ToolDefinition } from "../data/toolsRegistry";

const TOOL_SYNONYMS: Record<string, string[]> = {
  "json-validator": ["check json", "verify json", "syntax check", "json lint"],
  "json-formatter": ["pretty print", "beautify", "indent json", "pretty json"],
  "json-parser": ["decode json", "deserialize", "parse json"],
  "json-editor": ["tree editor", "edit json", "json ide"],
  "jsonl-validator": ["ndjson", "newline delimited json", "json lines"],
  "json-error-analyzer": ["diagnose json", "debug json", "syntax diagnostics"],
  "json-pretty-print": ["pretty printer", "pretty print json", "readable json"],
  "json-minify": ["compact json", "compress json", "remove whitespace"],
  "json-sort": ["sort keys", "alphabetize keys", "order properties"],
  "json-size-analyzer": ["payload size", "json metrics", "structure statistics"],
};

export function matchesToolSearch(tool: ToolDefinition, query: string): boolean {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return true;

  const terms = [
    tool.name,
    tool.description,
    ...tool.tags,
    ...(TOOL_SYNONYMS[tool.id] ?? []),
  ];

  return terms.some((term) => term.toLowerCase().includes(normalizedQuery));
}
