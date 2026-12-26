import { useRef, useState, type ChangeEvent } from "react";
import {
  ArrowUpDown,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Minimize2,
  PanelLeft,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import {
  getCategoryMeta,
  getToolById,
  type ToolCategoryId,
  type ToolDefinition,
} from "../../data/toolsRegistry";
import { IMPLEMENTED_TOOL_SEO } from "../../data/toolSeoContent";
import type { AppPage } from "../layout/TopNav";
import {
  formatJson,
  minifyJson,
  type FormatOptions,
  type ValidationResult,
} from "../../parser/jsonDoctor";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ToolSidebar } from "../layout/ToolSidebar";
import { DiagnosticsPanel } from "./DiagnosticsPanel";
import { DynamicConfigPanel } from "./DynamicConfigPanel";
import { cn } from "../../lib/utils";

export const VALID_SAMPLE = `{
  "service": "ghanex-api",
  "version": "1.2.0",
  "active": true,
  "endpoints": [
    { "method": "GET", "path": "/health", "auth": false },
    { "method": "POST", "path": "/v1/invoices", "auth": true }
  ],
  "limits": {
    "requestsPerMinute": 120,
    "maxPayloadKb": 512
  }
}`;

export const BROKEN_SAMPLE = `{
  "service": "ghanex-api",
  "version": "1.2.0",
  "endpoints": [
    { "method": "GET", "path": "/health" },
  ]
}`;

interface ToolWorkspaceProps {
  tool: ToolDefinition;
  input: string;
  output: string;
  indent: FormatOptions["indent"];
  sortKeys: boolean;
  validation: ValidationResult;
  favorites: string[];
  recentIds: string[];
  onInputChange: (val: string) => void;
  onOutputChange: (val: string) => void;
  onIndentChange: (indent: FormatOptions["indent"]) => void;
  onSortKeysChange: (sortKeys: boolean) => void;
  onToggleFavorite: (toolId: string) => void;
  onSelectTool: (toolId: string) => void;
  onNavigate: (page: AppPage, toolId?: string) => void;
  onSelectCategory: (category: ToolCategoryId) => void;
}

export function ToolWorkspace({
  tool,
  input,
  output,
  indent,
  sortKeys,
  validation,
  favorites,
  recentIds,
  onInputChange,
  onOutputChange,
  onIndentChange,
  onSortKeysChange,
  onToggleFavorite,
  onSelectTool,
  onNavigate,
  onSelectCategory,
}: ToolWorkspaceProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mobileEditor, setMobileEditor] = useState<"input" | "output">("input");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const category = getCategoryMeta(tool.category);
  const isFavorite = favorites.includes(tool.id);
  const seoContent = IMPLEMENTED_TOOL_SEO[tool.id];

  const handleFormat = (forceSort?: boolean) => {
    const res = formatJson(input, {
      indent,
      sortKeys: forceSort ?? sortKeys,
    });
    onOutputChange(res.ok ? res.output : "");
  };

  const handleMinify = () => {
    const res = minifyJson(input);
    onOutputChange(res.ok ? res.output : "");
  };

  const handleCopy = async () => {
    const text = output || (validation.valid ? input : "");
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const content = output || input;
    if (!content.trim()) return;
    const blob = new Blob([content], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tool.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onInputChange(reader.result);
        onOutputChange("");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleResetSettings = () => {
    onIndentChange(2);
    onSortKeysChange(false);
  };

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] bg-[#17212D]">
      <ToolSidebar
        activeToolId={tool.id}
        favorites={favorites}
        recentIds={recentIds}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onSelectTool={onSelectTool}
      />

      <div className="flex min-w-0 flex-1 flex-col xl:flex-row">
        <main className="flex min-w-0 flex-1 flex-col gap-4 p-4 pb-24">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#94A3B8]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("home");
              }}
              className="hover:text-[#E5E7EB]"
            >
              Home
            </a>
            <span>/</span>
            {category && (
              <>
                <a
                  href={`/categories/${category.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory(category.id);
                  }}
                  className="hover:text-[#E5E7EB]"
                >
                  {category.name}
                </a>
                <span>/</span>
              </>
            )}
            <span className="text-[#E5E7EB]">{tool.name}</span>
          </nav>

          {/* Tool Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#344252] pb-4">
            <div className="flex items-start gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Open tool sidebar"
                className="lg:hidden shrink-0"
              >
                <PanelLeft className="h-4 w-4" />
              </Button>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg font-semibold text-[#E5E7EB]">
                    {tool.name}
                  </h1>
                  {category && <Badge variant="secondary">{category.name}</Badge>}
                  {tool.status === "coming-soon" && (
                    <Badge variant="outline">Coming Soon</Badge>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#94A3B8]">{tool.description}</p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onToggleFavorite(tool.id)}
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <Star
                className={cn(
                  "h-3.5 w-3.5",
                  isFavorite ? "fill-amber-400 text-amber-400" : "text-[#94A3B8]",
                )}
              />
              {isFavorite ? "Favorited" : "Favorite"}
            </Button>
          </div>

          {tool.status === "coming-soon" ? (
            <Card className="my-auto mx-auto max-w-xl border-[#344252] bg-[#273342]">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">Coming Soon</Badge>
                  {category && <Badge variant="outline">{category.name}</Badge>}
                </div>
                <CardTitle className="mt-2 text-xl">{tool.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-[#94A3B8]">
                <p>{tool.description}</p>
                <p className="text-xs">
                  This tool is registered in the 71-tool JSON Doctor directory and
                  is scheduled for local browser implementation. Meanwhile, you can
                  use any of the live Phase 1 tools from the sidebar.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button onClick={() => onSelectTool("json-validator")}>
                    Open JSON Validator
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onSelectTool("json-formatter")}
                  >
                    Open JSON Formatter
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Processing Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#344252] bg-[#273342] p-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="sm" onClick={() => handleFormat()}>
                    <Sparkles className="h-3.5 w-3.5" />
                    Format
                  </Button>
                  <Button variant="secondary" size="sm" onClick={handleMinify}>
                    <Minimize2 className="h-3.5 w-3.5" />
                    Minify
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      onSortKeysChange(true);
                      handleFormat(true);
                    }}
                  >
                    <ArrowUpDown className="h-3.5 w-3.5" />
                    Sort Keys
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onOutputChange("")}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#22C55E]" />
                    Validate
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      onInputChange(VALID_SAMPLE);
                      onOutputChange("");
                    }}
                  >
                    Valid Sample
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      onInputChange(BROKEN_SAMPLE);
                      onOutputChange("");
                    }}
                    className="text-amber-300 hover:text-amber-200"
                  >
                    Broken Sample
                  </Button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,application/json,text/plain"
                    onChange={handleFileUpload}
                    className="hidden"
                    aria-label="Upload JSON file"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Upload
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleDownload}>
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      onInputChange("");
                      onOutputChange("");
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </Button>
                </div>
              </div>

              <div className="flex gap-1 rounded-lg border border-[#344252] bg-[#17212D] p-1 lg:hidden" role="group" aria-label="Select editor pane">
                <button type="button" aria-pressed={mobileEditor === "input"} onClick={() => setMobileEditor("input")} className={`flex-1 rounded-md px-3 py-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86B] ${mobileEditor === "input" ? "bg-[#273342] text-[#E5E7EB]" : "text-[#94A3B8]"}`}>Input</button>
                <button type="button" aria-pressed={mobileEditor === "output"} onClick={() => setMobileEditor("output")} className={`flex-1 rounded-md px-3 py-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86B] ${mobileEditor === "output" ? "bg-[#273342] text-[#E5E7EB]" : "text-[#94A3B8]"}`}>Output</button>
              </div>

              {/* Dual code editors: a pane switcher on small screens, side by side on desktop. */}
              <div className="grid min-h-[380px] flex-1 grid-cols-1 gap-4 lg:grid-cols-2">
                <div className={`${mobileEditor === "input" ? "flex" : "hidden"} min-w-0 flex-col gap-3 lg:flex`}>
                <div className="flex min-h-[300px] flex-col overflow-hidden rounded-xl border border-[#344252] bg-[#0E141B]">
                  <div className="flex items-center justify-between border-b border-[#344252] bg-[#273342] px-3.5 py-2 text-xs text-[#94A3B8]">
                    <label htmlFor="ws-input" className="font-medium text-[#E5E7EB]">
                      Input JSON
                    </label>
                    <span className="font-mono">{input.split("\n").length} lines</span>
                  </div>
                  <textarea
                    id="ws-input"
                    value={input}
                    onChange={(e) => onInputChange(e.target.value)}
                    spellCheck={false}
                    placeholder="Paste or type JSON here..."
                    className="min-h-[300px] flex-1 w-full resize-none bg-[#0E141B] p-3.5 font-mono text-xs leading-relaxed text-[#E5E7EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A86B]"
                  />
                  <div className="border-t border-[#344252] p-3"><DiagnosticsPanel validation={validation} /></div>
                </div>

                </div>

                <div className={`${mobileEditor === "output" ? "flex" : "hidden"} min-w-0 flex-col overflow-hidden rounded-xl border border-[#344252] bg-[#0E141B] lg:flex`}>
                  <div className="flex items-center justify-between border-b border-[#344252] bg-[#273342] px-3.5 py-2 text-xs text-[#94A3B8]">
                    <label htmlFor="ws-output" className="font-medium text-[#E5E7EB]">
                      Output
                    </label>
                    <span className="font-mono">
                      {output
                        ? `${output.split("\n").length} lines`
                        : "Run Format, Minify, or Sort"}
                    </span>
                  </div>
                  <textarea
                    id="ws-output"
                    value={output}
                    readOnly
                    spellCheck={false}
                    placeholder="Processed output will appear here..."
                    className="min-h-[300px] flex-1 w-full resize-none bg-[#0E141B] p-3.5 font-mono text-xs leading-relaxed text-[#22C55E] focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          {seoContent && (
            <section
              aria-label={`${tool.name} documentation`}
              className="mt-6 space-y-6 border-t border-[#344252] pt-6"
            >
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">What {tool.name} Does</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs leading-relaxed text-[#94A3B8]">
                    {seoContent.whatItDoes}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">When Developers Need It</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#94A3B8]">
                      {seoContent.whenNeeded.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">How to Use It</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#94A3B8]">
                      {seoContent.howToUse.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Example Input &amp; Output</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <pre className="overflow-x-auto rounded-md border border-[#344252] bg-[#0E141B] p-2.5 font-mono text-[11px] text-[#E5E7EB]">
                      <code>{seoContent.exampleInput}</code>
                    </pre>
                    <pre className="overflow-x-auto rounded-md border border-[#344252] bg-[#0E141B] p-2.5 font-mono text-[11px] text-[#22C55E]">
                      <code>{seoContent.exampleOutput}</code>
                    </pre>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Available Settings &amp; Limitations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-xs leading-relaxed text-[#94A3B8]">
                    <ul className="list-disc space-y-1 pl-4">
                      {seoContent.availableSettings.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <ul className="list-disc space-y-1 border-t border-[#344252] pt-2.5 pl-4">
                      {seoContent.limitations.map((lim) => (
                        <li key={lim}>{lim}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Frequently Asked Questions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-xs leading-relaxed">
                    {seoContent.faqs.map((faq) => (
                      <div key={faq.question}>
                        <h3 className="font-semibold text-[#E5E7EB]">
                          {faq.question}
                        </h3>
                        <p className="mt-0.5 text-[#94A3B8]">{faq.answer}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#94A3B8]">
                  Related Tools:
                </span>
                {seoContent.relatedToolIds.map((relId) => {
                  const rel = getToolById(relId);
                  if (!rel) return null;
                  return (
                    <a
                      key={rel.id}
                      href={rel.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectTool(rel.id);
                      }}
                      className="rounded-md border border-[#344252] bg-[#273342] px-2.5 py-1 text-xs text-[#E5E7EB] hover:border-[#C9A86B]"
                    >
                      {rel.name}
                    </a>
                  );
                })}
              </div>
            </section>
          )}
        </main>

        <DynamicConfigPanel
          tool={tool}
          indent={indent}
          sortKeys={sortKeys}
          onIndentChange={onIndentChange}
          onSortKeysChange={onSortKeysChange}
          onResetSettings={handleResetSettings}
        />
      </div>
    </div>
  );
}
