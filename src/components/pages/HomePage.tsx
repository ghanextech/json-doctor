import {
  ArrowRight,
  Braces,
  Clock3,
  Command,
  FileCheck2,
  ListFilter,
  Minimize2,
  Star,
} from "lucide-react";
import { TOOL_CATEGORIES, TOOLS_REGISTRY, type ToolCategoryId } from "../../data/toolsRegistry";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Footer } from "../layout/Footer";
import type { AppPage } from "../layout/TopNav";

interface HomePageProps {
  favorites: string[];
  recentIds: string[];
  onNavigate: (page: AppPage, toolId?: string) => void;
  onOpenSearch: () => void;
  onOpenQuickPanel: (tab: "favorites" | "recent" | "settings") => void;
  onSelectCategoryInExplore: (cat: ToolCategoryId) => void;
}

const QUICK_ACTIONS = [
  { id: "json-validator", label: "Validate", icon: FileCheck2, detail: "Check syntax and inspect diagnostics" },
  { id: "json-formatter", label: "Format", icon: Braces, detail: "Format with consistent indentation" },
  { id: "json-minify", label: "Minify", icon: Minimize2, detail: "Remove insignificant whitespace" },
  { id: "json-sort", label: "Sort Keys", icon: ListFilter, detail: "Sort object keys recursively" },
];

export function HomePage({
  favorites,
  recentIds,
  onNavigate,
  onOpenSearch,
  onOpenQuickPanel,
  onSelectCategoryInExplore,
}: HomePageProps) {
  const shortcutLabel = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";
  const favoriteTools = TOOLS_REGISTRY.filter((tool) => favorites.includes(tool.id)).slice(0, 4);
  const recentTools = recentIds
    .map((id) => TOOLS_REGISTRY.find((tool) => tool.id === id))
    .filter((tool): tool is (typeof TOOLS_REGISTRY)[number] => Boolean(tool))
    .slice(0, 4);

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <main className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:py-14">
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.72fr)] lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Browser-based JSON workspace
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Work with JSON.<br className="hidden sm:block" /> Keep your flow.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-secondary)]">
              Validate, format, minify, and inspect JSON in a focused developer workspace. Your core JSON processing stays in the browser.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => onNavigate("workspace")}>
                Open Workspace <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => onNavigate("explore")}>
                Browse all tools
              </Button>
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex h-11 items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                aria-label="Open command palette"
              >
                <Command className="h-4 w-4" />
                <span>Find a tool or action</span>
                <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px]">{shortcutLabel}</kbd>
              </button>
            </div>
          </div>

          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                  <Braces className="h-4 w-4 text-[var(--accent)]" /> Quick actions
                </div>
                <span className="text-xs text-[var(--text-secondary)]">4 ready</span>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {QUICK_ACTIONS.map(({ id, label, icon: Icon, detail }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onNavigate("tools", id)}
                    className="group flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--surface-muted)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-[var(--text-primary)]">{label}</span>
                      <span className="mt-0.5 block truncate text-xs text-[var(--text-secondary)]">{detail}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <ToolCollection
            title="Recently used"
            icon={Clock3}
            tools={recentTools}
            empty="Tools you open will appear here."
            onOpenPanel={() => onOpenQuickPanel("recent")}
            onNavigate={onNavigate}
          />
          <ToolCollection
            title="Favorites"
            icon={Star}
            tools={favoriteTools}
            empty="Favorite tools to keep them close."
            onOpenPanel={() => onOpenQuickPanel("favorites")}
            onNavigate={onNavigate}
          />
        </section>

        <section>
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Explore by category</p>
              <h2 className="mt-1 text-xl font-semibold text-[var(--text-primary)]">Five focused tool groups</h2>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onNavigate("explore")}>
              All 71 tools <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {TOOL_CATEGORIES.map((category) => {
              const Icon = category.icon;
              const count = TOOLS_REGISTRY.filter((tool) => tool.category === category.id).length;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onSelectCategoryInExplore(category.id)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 text-left transition-colors hover:border-[var(--accent)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-[var(--accent)]" />
                    <span className="text-[11px] text-[var(--text-secondary)]">{count} tools</span>
                  </div>
                  <h3 className="mt-3 text-sm font-medium text-[var(--text-primary)]">{category.name}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-[var(--text-secondary)]">{category.description}</p>
                </button>
              );
            })}
          </div>
        </section>
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function ToolCollection({
  title,
  icon: Icon,
  tools,
  empty,
  onOpenPanel,
  onNavigate,
}: {
  title: string;
  icon: typeof Star;
  tools: (typeof TOOLS_REGISTRY)[number][];
  empty: string;
  onOpenPanel: () => void;
  onNavigate: (page: AppPage, toolId?: string) => void;
}) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
          <Icon className="h-4 w-4 text-[var(--accent)]" /> {title}
        </h2>
        <button type="button" onClick={onOpenPanel} className="text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
          View all
        </button>
      </div>
      {tools.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-subtle)] px-4 py-5 text-sm text-[var(--text-secondary)]">{empty}</div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2">
          {tools.map((tool) => {
            const ToolIcon = tool.icon;
            return (
              <button key={tool.id} type="button" onClick={() => onNavigate("tools", tool.id)} className="flex min-w-0 items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3 text-left hover:border-[var(--accent)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
                <ToolIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-[var(--text-primary)]">{tool.name}</span>
                <span className="text-[10px] text-[var(--text-secondary)]">{tool.status === "implemented" ? "Ready" : "Soon"}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
