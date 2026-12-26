import { useEffect, useMemo, useState } from "react";
import { Braces, Check, Clock, FileCheck2, ListFilter, Minimize2, Search, Settings, Star } from "lucide-react";
import { TOOLS_REGISTRY } from "../../data/toolsRegistry";
import { matchesToolSearch } from "../../lib/toolSearch";
import type { FormatOptions } from "../../parser/jsonDoctor";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

type QuickAction = "validate" | "format" | "minify" | "sort";
const COMMANDS: Array<{ id: QuickAction; label: string; hint: string; icon: typeof Check }> = [
  { id: "validate", label: "Validate current JSON", hint: "Run local JSON validation", icon: FileCheck2 },
  { id: "format", label: "Format current JSON", hint: "Apply selected indentation", icon: Braces },
  { id: "minify", label: "Minify current JSON", hint: "Compact valid JSON", icon: Minimize2 },
  { id: "sort", label: "Sort current JSON keys", hint: "Format with recursive key sorting", icon: ListFilter },
];

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectTool: (toolId: string) => void;
  favorites: string[];
  recentIds: string[];
  onRunAction: (action: QuickAction) => void;
}

export function SearchDialog({ open, onOpenChange, onSelectTool, favorites, recentIds, onRunAction }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const q = query.trim().toLowerCase();
  const tools = useMemo(() => {
    const preferred = [...recentIds, ...favorites].filter((id, index, ids) => ids.indexOf(id) === index);
    const ordered = q ? TOOLS_REGISTRY : [
      ...preferred.map((id) => TOOLS_REGISTRY.find((tool) => tool.id === id)).filter((tool): tool is (typeof TOOLS_REGISTRY)[number] => Boolean(tool)),
      ...TOOLS_REGISTRY.filter((tool) => !preferred.includes(tool.id)),
    ];
    return ordered.filter((tool) => matchesToolSearch(tool, q)).slice(0, 20);
  }, [q, favorites, recentIds]);
  const commands = COMMANDS.filter((command) => !q || `${command.label} ${command.hint}`.toLowerCase().includes(q));
  const entries = [...commands.map((item) => ({ type: "command" as const, item })), ...tools.map((item) => ({ type: "tool" as const, item }))];

  useEffect(() => { setActiveIndex(0); }, [query, open]);
  useEffect(() => { document.getElementById(`command-option-${activeIndex}`)?.scrollIntoView({ block: "nearest" }); }, [activeIndex, open]);

  const run = (index: number) => {
    const selected = entries[index];
    if (!selected) return;
    if (selected.type === "command") onRunAction(selected.item.id);
    else onSelectTool(selected.item.id);
    onOpenChange(false);
    setQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={(next) => { onOpenChange(next); if (!next) setQuery(""); }}>
      <DialogContent className="max-w-2xl overflow-hidden p-0">
        <DialogHeader className="sr-only"><DialogTitle>Command palette</DialogTitle><DialogDescription>Search tools or run a workspace command. Use arrow keys to move and Enter to select.</DialogDescription></DialogHeader>
        <div className="flex items-center border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search className="mr-3 h-4 w-4 shrink-0 text-[var(--accent)]" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => {
            if (event.key === "ArrowDown") { event.preventDefault(); setActiveIndex((index) => Math.min(entries.length - 1, index + 1)); }
            if (event.key === "ArrowUp") { event.preventDefault(); setActiveIndex((index) => Math.max(0, index - 1)); }
            if (event.key === "Enter") { event.preventDefault(); run(activeIndex); }
          }} placeholder="Search 71 tools or type a command…" aria-label="Search tools and workspace commands" aria-controls="command-results" aria-activedescendant={entries[activeIndex] ? `command-option-${activeIndex}` : undefined} className="border-0 bg-transparent px-0 focus-visible:ring-0" autoFocus />
          <kbd className="hidden rounded border border-[var(--border-subtle)] px-1.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] sm:inline">ESC</kbd>
        </div>
        <ScrollArea className="max-h-[min(70vh,520px)] p-2">
          {entries.length === 0 ? <div className="py-10 text-center text-sm text-[var(--text-secondary)]">No matching tools or commands.</div> : <div id="command-results" role="listbox" aria-label="Tools and commands" className="space-y-1">
            {entries.map((entry, index) => {
              const Icon = entry.type === "command" ? entry.item.icon : entry.item.icon;
              const label = entry.type === "command" ? entry.item.label : entry.item.name;
              const detail = entry.type === "command" ? entry.item.hint : entry.item.description;
              const id = entry.type === "tool" ? entry.item.id : entry.item.id;
              const isFavorite = entry.type === "tool" && favorites.includes(entry.item.id);
              const isRecent = entry.type === "tool" && recentIds.includes(entry.item.id);
              return <button key={`${entry.type}-${id}`} id={`command-option-${index}`} type="button" role="option" aria-selected={activeIndex === index} onMouseEnter={() => setActiveIndex(index)} onClick={() => run(index)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${activeIndex === index ? "bg-[var(--surface-muted)]" : "hover:bg-[var(--surface)]"}`}>
                <Icon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-[var(--text-primary)]">{label}</span><span className="block truncate text-xs text-[var(--text-secondary)]">{detail}</span></span>
                {entry.type === "command" ? <Badge variant="secondary">Action</Badge> : <div className="flex shrink-0 items-center gap-1">{isRecent && !q && <Badge variant="secondary">Recent</Badge>}{isFavorite && !q && <Badge variant="secondary">Favorite</Badge>}<Badge variant={entry.item.status === "implemented" ? "success" : "outline"}>{entry.item.status === "implemented" ? "Ready" : "Coming Soon"}</Badge></div>}
                {activeIndex === index && <span className="hidden items-center gap-1 text-[10px] text-[var(--text-secondary)] sm:inline-flex"><span>Enter</span><Check className="h-3 w-3" /></span>}
              </button>;
            })}
          </div>}
        </ScrollArea>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-4 py-2 text-[10px] text-[var(--text-secondary)]"><span>Search by name, description, tags, or command</span><span>↑ ↓ Navigate · Enter Select · Esc Close</span></div>
      </DialogContent>
    </Dialog>
  );
}

interface QuickPanelDialogProps {
  open: boolean; tab: "favorites" | "recent" | "settings"; favorites: string[]; recentIds: string[];
  indent: FormatOptions["indent"]; sortKeys: boolean; onOpenChange: (open: boolean) => void;
  onTabChange: (tab: "favorites" | "recent" | "settings") => void; onSelectTool: (toolId: string) => void;
  onIndentChange: (indent: FormatOptions["indent"]) => void; onSortKeysChange: (sortKeys: boolean) => void;
}

export function QuickPanelDialog({ open, tab, favorites, recentIds, indent, sortKeys, onOpenChange, onTabChange, onSelectTool, onIndentChange, onSortKeysChange }: QuickPanelDialogProps) {
  const favTools = TOOLS_REGISTRY.filter((tool) => favorites.includes(tool.id));
  const recentTools = recentIds.map((id) => TOOLS_REGISTRY.find((tool) => tool.id === id)).filter((tool): tool is (typeof TOOLS_REGISTRY)[number] => Boolean(tool));
  const list = (tools: typeof favTools, empty: string) => tools.length ? <div className="space-y-1">{tools.map((tool) => <button key={tool.id} type="button" onClick={() => { onSelectTool(tool.id); onOpenChange(false); }} className="flex w-full items-center justify-between rounded-md border border-[var(--border-subtle)] px-3 py-2 text-left text-sm hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"><span className="truncate text-[var(--text-primary)]">{tool.name}</span><Badge variant={tool.status === "implemented" ? "success" : "outline"}>{tool.status === "implemented" ? "Ready" : "Coming Soon"}</Badge></button>)}</div> : <p className="py-5 text-center text-sm text-[var(--text-secondary)]">{empty}</p>;
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogHeader><DialogTitle>Quick panel</DialogTitle><DialogDescription>Open favorites and recent tools or adjust workspace defaults.</DialogDescription></DialogHeader><Tabs value={tab} onValueChange={(value) => onTabChange(value as typeof tab)}><TabsList className="grid w-full grid-cols-3"><TabsTrigger value="favorites" className="gap-1.5"><Star className="h-3.5 w-3.5" /> Favorites</TabsTrigger><TabsTrigger value="recent" className="gap-1.5"><Clock className="h-3.5 w-3.5" /> Recent</TabsTrigger><TabsTrigger value="settings" className="gap-1.5"><Settings className="h-3.5 w-3.5" /> Settings</TabsTrigger></TabsList><TabsContent value="favorites">{list(favTools, "No favorites yet. Star a tool to save it here.")}</TabsContent><TabsContent value="recent">{list(recentTools, "Tools you open will appear here.")}</TabsContent><TabsContent value="settings" className="space-y-5 pt-3"><div className="space-y-1.5"><label htmlFor="default-indent" className="text-sm text-[var(--text-secondary)]">Default indentation</label><Select value={String(indent)} onValueChange={(value) => onIndentChange(value === "tab" ? "tab" : Number(value) as 2 | 4)}><SelectTrigger id="default-indent"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="2">2 spaces</SelectItem><SelectItem value="4">4 spaces</SelectItem><SelectItem value="tab">Tab</SelectItem></SelectContent></Select></div><div className="flex items-center justify-between gap-4"><div><label htmlFor="default-sort" className="text-sm font-medium text-[var(--text-primary)]">Sort object keys by default</label><p className="text-xs text-[var(--text-secondary)]">Recursively sort keys when formatting</p></div><Switch id="default-sort" checked={sortKeys} onCheckedChange={onSortKeysChange} /></div></TabsContent></Tabs></DialogContent></Dialog>;
}
