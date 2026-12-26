import { useMemo, useState } from "react";
import { ArrowRight, Search, Star } from "lucide-react";
import { getCategoryMeta, TOOL_CATEGORIES, TOOLS_REGISTRY, type ToolCategoryId } from "../../data/toolsRegistry";
import { CATEGORY_SEO_CONTENT, EXPLORE_GUIDES } from "../../data/toolSeoContent";
import { matchesToolSearch } from "../../lib/toolSearch";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Footer } from "../layout/Footer";
import type { AppPage } from "../layout/TopNav";

interface ExplorePageProps {
  initialCategory?: ToolCategoryId | "all";
  isDirectoryView?: boolean;
  favorites: string[];
  onToggleFavorite: (toolId: string) => void;
  onNavigate: (page: AppPage, toolId?: string) => void;
  onSelectCategory?: (category: ToolCategoryId | "all") => void;
}

export function ExplorePage({ initialCategory = "all", favorites, onToggleFavorite, onNavigate, onSelectCategory }: ExplorePageProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ToolCategoryId | "all">(initialCategory);
  const [status, setStatus] = useState<"all" | "implemented" | "coming-soon">("implemented");
  const activeSeo = category === "all" ? undefined : CATEGORY_SEO_CONTENT[category];
  const readyCount = TOOLS_REGISTRY.filter((tool) => tool.status === "implemented").length;
  const comingSoonCount = TOOLS_REGISTRY.length - readyCount;

  const filtered = useMemo(() => {
    return TOOLS_REGISTRY.filter((tool) => {
      const categoryMatch = category === "all" || tool.category === category;
      const statusMatch = status === "all" || tool.status === status;
      const searchMatch = matchesToolSearch(tool, query);
      return categoryMatch && statusMatch && searchMatch;
    });
  }, [query, category, status]);

  const chooseCategory = (next: ToolCategoryId | "all") => {
    setCategory(next);
    onSelectCategory?.(next);
  };

  return <div className="min-h-[calc(100vh-4rem)]">
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-11">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-[var(--text-secondary)]"><button type="button" onClick={() => onNavigate("home")} className="hover:text-[var(--text-primary)]">Home</button><span aria-hidden="true">/</span><span aria-current="page" className="text-[var(--text-primary)]">All tools</span></nav>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Tool directory · {TOOLS_REGISTRY.length} entries</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">All tools</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">Find a browser-ready JSON utility or preview what is planned. Only tools marked Ready can process data today.</p></div>
        <label className="relative block w-full lg:max-w-sm"><Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--text-secondary)]" /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, description, or tag…" aria-label="Search tools by name, description, or tag" className="h-10 pl-9" /></label>
      </div>

      {activeSeo && <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-4"><p className="text-sm leading-6 text-[var(--text-secondary)]">{activeSeo.overview}</p><details className="mt-3"><summary className="cursor-pointer text-xs font-medium text-[var(--text-primary)]">Category use cases and related topics</summary><div className="mt-3 grid gap-4 sm:grid-cols-2"><div><h2 className="text-xs font-semibold text-[var(--text-primary)]">Common problems</h2><ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-[var(--text-secondary)]">{activeSeo.problemsAddressed.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h2 className="text-xs font-semibold text-[var(--text-primary)]">Use cases</h2><ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-[var(--text-secondary)]">{activeSeo.useCases.map((item) => <li key={item}>{item}</li>)}</ul></div></div></details><div className="mt-3 flex flex-wrap items-center gap-2 text-xs"><span className="text-[var(--text-secondary)]">Related categories</span>{activeSeo.relatedCategories.map((id) => { const meta = getCategoryMeta(id); return meta ? <button key={id} type="button" onClick={() => chooseCategory(id)} className="rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-[var(--text-primary)] hover:border-[var(--accent)]/60">{meta.name}</button> : null; })}</div></div>}

      <section aria-label="Filter tools" className="mt-7 space-y-3">
        <div className="flex flex-wrap gap-2">
          {[{ id: "all" as const, label: `All ${TOOLS_REGISTRY.length}` }, ...TOOL_CATEGORIES.map((item) => ({ id: item.id, label: item.name }))].map((item) => <button key={item.id} type="button" onClick={() => chooseCategory(item.id)} aria-pressed={category === item.id} className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${category === item.id ? "border-[var(--accent)]/60 bg-[var(--accent)]/10 text-[var(--text-primary)]" : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}>{item.label}</button>)}
        </div>
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-3">
          <span className="mr-1 text-xs text-[var(--text-secondary)]">Availability</span>
          {([{ id: "implemented" as const, label: "Ready" }, { id: "coming-soon" as const, label: "Coming Soon" }, { id: "all" as const, label: "All" }]).map((item) => <button key={item.id} type="button" onClick={() => setStatus(item.id)} aria-pressed={status === item.id} className={`rounded-full px-3 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${status === item.id ? "bg-[var(--surface-muted)] text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}>{item.label}{item.id === "implemented" ? ` · ${readyCount}` : item.id === "coming-soon" ? ` · ${comingSoonCount}` : ""}</button>)}
          <span className="ml-auto text-xs text-[var(--text-secondary)]" aria-live="polite">Showing {filtered.length} of {TOOLS_REGISTRY.length}</span>
        </div>
      </section>

      <section aria-label="Tool results" className="mt-5">
        {filtered.length ? <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((tool) => {
            const Icon = tool.icon;
            const isFavorite = favorites.includes(tool.id);
            return <article key={tool.id} className="group flex min-h-[158px] flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]/50">
              <div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--surface-muted)] text-[var(--accent)]"><Icon className="h-4 w-4" /></span><div className="min-w-0 flex-1"><h2 className="text-sm font-semibold leading-5 text-[var(--text-primary)]">{tool.name}</h2><p className="mt-1 line-clamp-2 text-xs leading-5 text-[var(--text-secondary)]">{tool.description}</p></div><button type="button" onClick={() => onToggleFavorite(tool.id)} aria-label={isFavorite ? `Remove ${tool.name} from favorites` : `Add ${tool.name} to favorites`} aria-pressed={isFavorite} className="rounded-md p-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"><Star className={`h-4 w-4 ${isFavorite ? "fill-current text-[var(--accent)]" : ""}`} /></button></div>
              <div className="mt-auto flex items-center justify-between gap-3 pt-4"><Badge variant={tool.status === "implemented" ? "success" : "outline"}>{tool.status === "implemented" ? "Ready" : "Coming Soon"}</Badge>{tool.status === "implemented" ? <Button size="sm" onClick={() => onNavigate("tools", tool.id)}>Open tool <ArrowRight className="h-3.5 w-3.5" /></Button> : <Button size="sm" variant="outline" onClick={() => onNavigate("tools", tool.id)}>View details</Button>}</div>
            </article>;
          })}
        </div> : <div className="rounded-xl border border-dashed border-[var(--border-subtle)] px-5 py-12 text-center"><Search className="mx-auto h-5 w-5 text-[var(--text-secondary)]" /><h2 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">No tools match this search</h2><p className="mt-1 text-xs text-[var(--text-secondary)]">Try another phrase or clear a filter.</p><Button variant="outline" size="sm" className="mt-4" onClick={() => { setQuery(""); setCategory("all"); setStatus("all"); }}>Clear filters</Button></div>}
      </section>

      {category === "all" && status !== "coming-soon" && !query && <section className="mt-12 border-t border-[var(--border-subtle)] pt-7"><div className="mb-4"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Developer notes</p><h2 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">Practical JSON guides</h2></div><div className="grid gap-3 md:grid-cols-2">{EXPLORE_GUIDES.map((guide) => <article key={guide.id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-4"><h3 className="text-sm font-medium text-[var(--text-primary)]">{guide.title}</h3><p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">{guide.summary}</p><button type="button" onClick={() => onNavigate("tools", guide.relatedToolId)} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline">{guide.relatedToolLabel}<ArrowRight className="h-3 w-3" /></button></article>)}</div></section>}
    </main>
    <Footer onNavigate={onNavigate} />
  </div>;
}
