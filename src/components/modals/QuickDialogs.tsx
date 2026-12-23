import { useMemo, useState } from "react";
import { Clock, Search, Settings, Star } from "lucide-react";
import { TOOLS_REGISTRY } from "../../data/toolsRegistry";
import type { FormatOptions } from "../../parser/jsonDoctor";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Switch } from "../ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectTool: (toolId: string) => void;
}

export function SearchDialog({
  open,
  onOpenChange,
  onSelectTool,
}: SearchDialogProps) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS_REGISTRY.slice(0, 12);
    return TOOLS_REGISTRY.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.includes(q)),
    ).slice(0, 20);
  }, [query]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0 overflow-hidden">
        <div className="flex items-center border-b border-[#26364D] px-4 py-3">
          <Search className="mr-2.5 h-4 w-4 text-[#94A3B8]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 71 tools (e.g. validator, yaml, diff, zod)..."
            className="border-0 bg-transparent px-0 focus-visible:ring-0"
            autoFocus
          />
        </div>
        <ScrollArea className="max-h-80 p-2">
          {results.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#94A3B8]">
              No matching tools found.
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => {
                      onSelectTool(tool.id);
                      onOpenChange(false);
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left hover:bg-[#142033] cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-[#E5E7EB]">
                          {tool.name}
                        </div>
                        <div className="truncate text-xs text-[#94A3B8]">
                          {tool.description}
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={tool.status === "implemented" ? "success" : "outline"}
                      className="shrink-0"
                    >
                      {tool.status === "implemented" ? "Ready" : "Soon"}
                    </Badge>
                  </button>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

interface QuickPanelDialogProps {
  open: boolean;
  tab: "favorites" | "recent" | "settings";
  favorites: string[];
  recentIds: string[];
  indent: FormatOptions["indent"];
  sortKeys: boolean;
  onOpenChange: (open: boolean) => void;
  onTabChange: (tab: "favorites" | "recent" | "settings") => void;
  onSelectTool: (toolId: string) => void;
  onIndentChange: (indent: FormatOptions["indent"]) => void;
  onSortKeysChange: (sortKeys: boolean) => void;
}

export function QuickPanelDialog({
  open,
  tab,
  favorites,
  recentIds,
  indent,
  sortKeys,
  onOpenChange,
  onTabChange,
  onSelectTool,
  onIndentChange,
  onSortKeysChange,
}: QuickPanelDialogProps) {
  const favTools = TOOLS_REGISTRY.filter((t) => favorites.includes(t.id));
  const recentTools = recentIds
    .map((id) => TOOLS_REGISTRY.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Workspace Quick Panel</DialogTitle>
          <DialogDescription>
            Access favorites, recently used tools, and default editor settings.
          </DialogDescription>
        </DialogHeader>

        <Tabs
          value={tab}
          onValueChange={(v) =>
            onTabChange(v as "favorites" | "recent" | "settings")
          }
        >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="favorites" className="gap-1.5">
              <Star className="h-3.5 w-3.5" />
              Favorites
            </TabsTrigger>
            <TabsTrigger value="recent" className="gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              Recent
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-1.5">
              <Settings className="h-3.5 w-3.5" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="favorites" className="space-y-2">
            {favTools.length === 0 ? (
              <p className="py-4 text-center text-xs text-[#94A3B8]">
                No favorite tools yet. Click Favorite on any tool to pin it here.
              </p>
            ) : (
              favTools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    onSelectTool(tool.id);
                    onOpenChange(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg border border-[#26364D] bg-[#142033] px-3 py-2 text-left text-xs hover:border-[#3B82F6] cursor-pointer"
                >
                  <span className="font-medium text-[#E5E7EB]">{tool.name}</span>
                  <Badge variant={tool.status === "implemented" ? "success" : "outline"}>
                    {tool.status === "implemented" ? "Ready" : "Soon"}
                  </Badge>
                </button>
              ))
            )}
          </TabsContent>

          <TabsContent value="recent" className="space-y-2">
            {recentTools.length === 0 ? (
              <p className="py-4 text-center text-xs text-[#94A3B8]">
                No recently opened tools yet.
              </p>
            ) : (
              recentTools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    onSelectTool(tool.id);
                    onOpenChange(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg border border-[#26364D] bg-[#142033] px-3 py-2 text-left text-xs hover:border-[#3B82F6] cursor-pointer"
                >
                  <span className="font-medium text-[#E5E7EB]">{tool.name}</span>
                  <Badge variant={tool.status === "implemented" ? "success" : "outline"}>
                    {tool.status === "implemented" ? "Ready" : "Soon"}
                  </Badge>
                </button>
              ))
            )}
          </TabsContent>

          <TabsContent value="settings" className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-xs text-[#94A3B8]">Default Indentation</label>
              <Select
                value={String(indent)}
                onValueChange={(v) =>
                  onIndentChange(v === "tab" ? "tab" : (Number(v) as 2 | 4))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 spaces</SelectItem>
                  <SelectItem value="4">4 spaces</SelectItem>
                  <SelectItem value="tab">Tab</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-[#E5E7EB]">
                  Sort Object Keys by Default
                </div>
                <div className="text-[11px] text-[#94A3B8]">
                  Recursively sort keys when formatting
                </div>
              </div>
              <Switch checked={sortKeys} onCheckedChange={onSortKeysChange} />
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
