import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import type { ValidationResult } from "../../parser/jsonDoctor";

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

interface DiagnosticsPanelProps {
  validation: ValidationResult;
}

export function DiagnosticsPanel({ validation }: DiagnosticsPanelProps) {
  if (validation.valid) {
    return (
      <div className="rounded-xl border border-[#22C55E]/30 bg-[#22C55E]/10 px-4 py-3 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium text-[#22C55E]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Valid JSON</span>
            <span className="text-xs font-normal text-[#22C55E]/80">
              · {validation.stats.rootType}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#E5E7EB]">
            <span>
              Raw: <strong>{formatBytes(validation.stats.rawBytes)}</strong>
            </span>
            <span>
              Minified: <strong>{formatBytes(validation.stats.minifiedBytes)}</strong>
            </span>
            <span>
              Savings: <strong>{validation.stats.savingsPercent}%</strong>
            </span>
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-[#22C55E]/20 pt-2.5 text-xs text-[#94A3B8] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          <span>
            Keys: <strong className="text-[#E5E7EB]">{validation.stats.keys}</strong>
          </span>
          <span>
            Depth: <strong className="text-[#E5E7EB]">{validation.stats.maxDepth}</strong>
          </span>
          <span>
            Values: <strong className="text-[#E5E7EB]">{validation.stats.totalValues}</strong>
          </span>
          <span>
            Objects: <strong className="text-[#E5E7EB]">{validation.stats.objectCount}</strong>
          </span>
          <span>
            Arrays: <strong className="text-[#E5E7EB]">{validation.stats.arrayCount}</strong>
          </span>
          <span>
            Strings: <strong className="text-[#E5E7EB]">{validation.stats.stringCount}</strong>
          </span>
          <span>
            Numbers: <strong className="text-[#E5E7EB]">{validation.stats.numberCount}</strong>
          </span>
          <span>
            Booleans: <strong className="text-[#E5E7EB]">{validation.stats.booleanCount}</strong>
          </span>
          <span>
            Nulls: <strong className="text-[#E5E7EB]">{validation.stats.nullCount}</strong>
          </span>
          <span>
            Max Array: <strong className="text-[#E5E7EB]">{validation.stats.maxArrayLength}</strong>
          </span>
          <span>
            Max Object: <strong className="text-[#E5E7EB]">{validation.stats.maxObjectSize}</strong>
          </span>
          <span>
            Empty: <strong className="text-[#E5E7EB]">{validation.stats.emptyContainers}</strong>
          </span>
        </div>
      </div>
    );
  }

  if (validation.error.message === "Input is empty.") {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-[#26364D] bg-[#142033] px-4 py-3 text-sm text-[#94A3B8]">
        <Info className="h-4 w-4 shrink-0 text-[#3B82F6]" />
        <span className="font-medium text-[#E5E7EB]">Ready for JSON</span>
        <span className="text-xs">
          Paste, load a sample, or upload a .json file to validate locally.
        </span>
      </div>
    );
  }

  return (
    <section
      aria-label="JSON error diagnostics"
      aria-live="polite"
      role="alert"
      className="overflow-hidden rounded-xl border border-[#EF4444]/40 bg-[#142033]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EF4444]/25 bg-[#EF4444]/10 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <AlertTriangle className="h-4 w-4 shrink-0 text-[#EF4444]" />
          <div className="min-w-0">
            <h3 className="text-xs font-semibold text-[#E5E7EB]">
              Syntax Error at Line {validation.error.line}, Column {validation.error.column}
            </h3>
            <p className="mt-0.5 break-words text-xs text-[#EF4444]">
              {validation.error.message}
            </p>
          </div>
        </div>
        <div className="rounded-md border border-[#EF4444]/30 bg-[#0B1424] px-2.5 py-1 font-mono text-xs text-[#E5E7EB]">
          Ln {validation.error.line} : Col {validation.error.column}
        </div>
      </div>

      <div className="grid gap-3 p-3.5 md:grid-cols-[minmax(0,1.4fr)_minmax(220px,1fr)]">
        {validation.error.snippet ? (
          <pre className="max-h-36 overflow-auto rounded-lg border border-[#26364D] bg-[#0B1424] p-3 font-mono text-xs leading-5 text-[#E5E7EB]">
            <code>{validation.error.snippet}</code>
          </pre>
        ) : null}
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
            Diagnostic Hint
          </div>
          <p className="text-xs leading-relaxed text-[#E5E7EB]/90">
            {validation.error.hint}
          </p>
        </div>
      </div>
    </section>
  );
}
