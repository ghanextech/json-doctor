import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Clock,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Star,
  X,
} from "lucide-react";
import {
  TOOL_CATEGORIES,
  TOOLS_REGISTRY,
  type ToolCategoryId,
} from "../../data/toolsRegistry";
import { Input } from "../ui/input";
import { ScrollArea } from "../ui/scroll-area";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";

interface ToolSidebarProps {
  activeToolId: string;
  favorites: string[];
  recentIds: string[];
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onSelectTool: (toolId: string) => void;
  onOpenExplore: () => void;
}

export function ToolSidebar({
  activeToolId,
  favorites,
  recentIds,
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onSelectTool,
  onOpenExplore,
}: ToolSidebarProps) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<ToolCategoryId, boolean>>({
    "validators-formatters": true,
    "view-query": true,
    "data-converters": false,
    "code-generators": false,
    "developer-workflows": false,
  });

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS_REGISTRY;
    return TOOLS_REGISTRY.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.tags.some((tag) => tag.includes(q)),
    );
  }, [query]);

  const favoriteTools = useMemo(
    () => TOOLS_REGISTRY.filter((t) => favorites.includes(t.id)),
    [favorites],
  );

  const recentTools = useMemo(
    () =>
      recentIds
        .map((id) => TOOLS_REGISTRY.find((t) => t.id === id))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [recentIds],
  );

  const toggleCategory = (id: ToolCategoryId) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (collapsed && !mobileOpen) {
    return (
      <aside className="hidden lg:flex w-12 shrink-0 flex-col items-center border-r border-[#26364D] bg-[#0F1B2D] py-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          aria-label="Expand sidebar"
          title="Expand sidebar"
        >
          <PanelLeftOpen className="h-4 w-4" />
        </Button>
      </aside>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0F1B2D] text-[#E5E7EB]">
      <div className="flex items-center justify-between border-b border-[#26364D] px-3 py-2.5">
        <button
          type="button"
          onClick={() => {
            onOpenExplore();
            onCloseMobile();
          }}
          className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] hover:text-[#E5E7EB] cursor-pointer"
        >
          All Tools ({TOOLS_REGISTRY.length})
        </button>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="hidden lg:inline-flex h-7 w-7"
          >
            <PanelLeftClose className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden h-7 w-7"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="p-2.5 border-b border-[#26364D]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#94A3B8]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools..."
            aria-label="Filter tools in sidebar"
            className="h-8 pl-8 text-xs"
          />
        </div>
      </div>

      <ScrollArea className="flex-1 px-2 py-2">
        {!query && favoriteTools.length > 0 && (
          <div className="mb-3">
            <div className="flex items-center gap-1.5 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              <Star className="h-3 w-3 text-amber-400" />
              <span>Favorites</span>
            </div>
            <div className="mt-1 space-y-0.5">
              {favoriteTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={`fav-${tool.id}`}
                    type="button"
                    onClick={() => {
                      onSelectTool(tool.id);
                      onCloseMobile();
                    }}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors cursor-pointer",
                      activeToolId === tool.id
                        ? "bg-[#3B82F6]/15 text-[#E5E7EB] border border-[#3B82F6]/40"
                        : "text-[#94A3B8] hover:bg-[#142033] hover:text-[#E5E7EB]",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{tool.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {!query && recentTools.length > 0 && (
          <div className="mb-3">
            <div className="flex items-center gap-1.5 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              <Clock className="h-3 w-3 text-[#3B82F6]" />
              <span>Recently Used</span>
            </div>
            <div className="mt-1 space-y-0.5">
              {recentTools.slice(0, 4).map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={`recent-${tool.id}`}
                    type="button"
                    onClick={() => {
                      onSelectTool(tool.id);
                      onCloseMobile();
                    }}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors cursor-pointer",
                      activeToolId === tool.id
                        ? "bg-[#3B82F6]/15 text-[#E5E7EB] border border-[#3B82F6]/40"
                        : "text-[#94A3B8] hover:bg-[#142033] hover:text-[#E5E7EB]",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{tool.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          {TOOL_CATEGORIES.map((category) => {
            const catTools = filteredTools.filter((t) => t.category === category.id);
            if (query && catTools.length === 0) return null;
            const isOpen = query ? true : expanded[category.id];
            const CatIcon = category.icon;

            return (
              <div key={category.id}>
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-xs font-medium text-[#E5E7EB] hover:bg-[#142033] cursor-pointer"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    {isOpen ? (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                    )}
                    <CatIcon className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
                    <span className="truncate">{category.name}</span>
                  </span>
                  <span className="ml-1 text-[10px] text-[#94A3B8]">
                    {catTools.length}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-0.5 space-y-0.5 pl-4">
                    {catTools.map((tool) => {
                      const Icon = tool.icon;
                      const isActive = activeToolId === tool.id;
                      return (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => {
                            onSelectTool(tool.id);
                            onCloseMobile();
                          }}
                          className={cn(
                            "flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors cursor-pointer",
                            isActive
                              ? "bg-[#3B82F6]/15 text-[#E5E7EB] border border-[#3B82F6]/40"
                              : "text-[#94A3B8] hover:bg-[#142033] hover:text-[#E5E7EB]",
                          )}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <Icon className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{tool.name}</span>
                          </span>
                          {tool.status === "implemented" ? (
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]"
                              title="Available"
                            />
                          ) : (
                            <Badge variant="outline" className="px-1 py-0 text-[9px]">
                              Soon
                            </Badge>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-72 shrink-0 border-r border-[#26364D] bg-[#0F1B2D]">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-[#26364D] bg-[#0F1B2D] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
