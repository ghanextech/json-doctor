import { RotateCcw, SlidersHorizontal } from "lucide-react";
import type { ToolDefinition } from "../../data/toolsRegistry";
import type { FormatOptions, ValidationResult } from "../../parser/jsonDoctor";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { formatBytes } from "./DiagnosticsPanel";

interface DynamicConfigPanelProps {
  tool: ToolDefinition;
  indent: FormatOptions["indent"];
  sortKeys: boolean;
  validation: ValidationResult;
  onIndentChange: (indent: FormatOptions["indent"]) => void;
  onSortKeysChange: (sortKeys: boolean) => void;
  onResetSettings: () => void;
}

export function DynamicConfigPanel({
  tool,
  indent,
  sortKeys,
  validation,
  onIndentChange,
  onSortKeysChange,
  onResetSettings,
}: DynamicConfigPanelProps) {
  return (
    <aside
      aria-label="Tool configuration"
      className="w-full xl:w-72 shrink-0 border-t xl:border-t-0 xl:border-l border-[#26364D] bg-[#0F1B2D] p-4 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#3B82F6]" />
          <span>Configuration</span>
        </div>
        {tool.status === "implemented" && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetSettings}
            className="h-7 px-2 text-xs"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </Button>
        )}
      </div>

      <Separator />

      {tool.status === "coming-soon" ? (
        <div className="rounded-lg border border-[#26364D] bg-[#142033] p-3.5 text-xs text-[#94A3B8] space-y-2">
          <Badge variant="secondary">Coming Soon</Badge>
          <p className="leading-relaxed">
            Settings for <strong className="text-[#E5E7EB]">{tool.name}</strong>{" "}
            will appear here once this tool is implemented.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {(tool.processorMode === "format" || tool.processorMode === "sort") && (
            <div className="space-y-3 rounded-lg border border-[#26364D] bg-[#142033] p-3.5">
              <div className="text-xs font-medium text-[#E5E7EB]">
                Formatting Options
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-[#94A3B8]">Indentation</label>
                <Select
                  value={String(indent)}
                  onValueChange={(value) =>
                    onIndentChange(value === "tab" ? "tab" : (Number(value) as 2 | 4))
                  }
                >
                  <SelectTrigger aria-label="Indentation">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2">2 spaces</SelectItem>
                    <SelectItem value="4">4 spaces</SelectItem>
                    <SelectItem value="tab">Tab (\t)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="space-y-0.5">
                  <label
                    htmlFor="config-sort-keys"
                    className="text-xs font-medium text-[#E5E7EB]"
                  >
                    Sort Keys
                  </label>
                  <p className="text-[11px] text-[#94A3B8]">
                    Alphabetical recursive sort
                  </p>
                </div>
                <Switch
                  id="config-sort-keys"
                  checked={sortKeys}
                  onCheckedChange={onSortKeysChange}
                />
              </div>
            </div>
          )}

          <div className="space-y-2.5 rounded-lg border border-[#26364D] bg-[#142033] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#E5E7EB]">
                Validation Status
              </span>
              <Badge variant={validation.valid ? "success" : "destructive"}>
                {validation.valid ? "Valid" : "Invalid"}
              </Badge>
            </div>

            {validation.valid ? (
              <dl className="space-y-1.5 text-xs text-[#94A3B8]">
                <div className="flex justify-between">
                  <dt>Root Type</dt>
                  <dd className="font-mono text-[#E5E7EB]">
                    {validation.stats.rootType}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Raw Size</dt>
                  <dd className="font-mono text-[#E5E7EB]">
                    {formatBytes(validation.stats.rawBytes)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Minified Size</dt>
                  <dd className="font-mono text-[#E5E7EB]">
                    {formatBytes(validation.stats.minifiedBytes)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Savings</dt>
                  <dd className="font-mono text-[#22C55E]">
                    {validation.stats.savingsPercent}%
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Total Keys</dt>
                  <dd className="font-mono text-[#E5E7EB]">
                    {validation.stats.keys}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Max Depth</dt>
                  <dd className="font-mono text-[#E5E7EB]">
                    {validation.stats.maxDepth}
                  </dd>
                </div>
              </dl>
            ) : (
              <dl className="space-y-1.5 text-xs text-[#94A3B8]">
                <div className="flex justify-between">
                  <dt>Line</dt>
                  <dd className="font-mono text-[#EF4444]">
                    {validation.error.line}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Column</dt>
                  <dd className="font-mono text-[#EF4444]">
                    {validation.error.column}
                  </dd>
                </div>
                <div className="pt-1 text-[11px] text-[#E5E7EB]/85">
                  {validation.error.message}
                </div>
              </dl>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
