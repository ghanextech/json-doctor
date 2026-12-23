import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search, Star } from "lucide-react";
import {
  getCategoryMeta,
  TOOL_CATEGORIES,
  TOOLS_REGISTRY,
  type ToolCategoryId,
} from "../../data/toolsRegistry";
import {
  CATEGORY_SEO_CONTENT,
  EXPLORE_GUIDES,
} from "../../data/toolSeoContent";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Footer } from "../layout/Footer";
import type { AppPage } from "../layout/TopNav";
import { cn } from "../../lib/utils";

interface ExplorePageProps {
  initialCategory?: ToolCategoryId | "all";
  isDirectoryView?: boolean;
  favorites: string[];
  onToggleFavorite: (toolId: string) => void;
  onNavigate: (page: AppPage, toolId?: string) => void;
  onSelectCategory?: (category: ToolCategoryId) => void;
}

export function ExplorePage({
  initialCategory = "all",
  isDirectoryView = false,
  favorites,
  onToggleFavorite,
  onNavigate,
  onSelectCategory,
}: ExplorePageProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ToolCategoryId | "all">(initialCategory);
  const [statusFilter, setStatusFilter] = useState<
    "all" | "implemented" | "coming-soon"
  >("all");

  const activeCategoryMeta =
    category !== "all" ? getCategoryMeta(category) : undefined;
  const activeCategorySeo =
    category !== "all" ? CATEGORY_SEO_CONTENT[category] : undefined;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS_REGISTRY.filter((tool) => {
      const catOk = category === "all" || tool.category === category;
      const statusOk = statusFilter === "all" || tool.status === statusFilter;
      const queryOk =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.tags.some((t) => t.includes(q));
      return catOk && statusOk && queryOk;
    });
  }, [query, category, statusFilter]);

  const handleCategoryClick = (catId: ToolCategoryId | "all") => {
    setCategory(catId);
    if (catId !== "all" && onSelectCategory) {
      onSelectCategory(catId);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-[#E5E7EB]">
      <div className="mx-auto max-w-[1400px] px-4 py-10 pb-24">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-1.5 text-xs text-[#94A3B8]"
        >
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
          <span className="text-[#E5E7EB]">
            {activeCategoryMeta
              ? activeCategoryMeta.name
              : isDirectoryView
                ? "Tools Directory"
                : "Explore"}
          </span>
        </nav>

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#E5E7EB]">
              {activeCategoryMeta
                ? activeCategoryMeta.name
                : isDirectoryView
                  ? "JSON Doctor Tools Directory"
                  : "Explore JSON Guides & Developer Tools"}
            </h1>
            {activeCategorySeo ? (
              <p className="mt-1.5 max-w-3xl text-sm text-[#94A3B8]">
                {activeCategorySeo.overview}
              </p>
            ) : (
              <p className="mt-1.5 max-w-3xl text-sm text-[#94A3B8]">
                Browse working Phase 1 browser tools and upcoming utilities across
                five categories. Unfinished tools are clearly marked Coming Soon.
              </p>
            )}
          </div>
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#94A3B8]" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools, formats, tags..."
              className="pl-9"
            />
          </div>
        </div>

        {/* Category-specific SEO & Developer Context */}
        {activeCategorySeo && (
          <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">
                  Common Problems Addressed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#94A3B8]">
                  {activeCategorySeo.problemsAddressed.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Practical Use Cases</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#94A3B8]">
                  {activeCategorySeo.useCases.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-2 border-t border-[#26364D] pt-2.5 text-xs">
                  <span className="text-[#94A3B8]">Related categories:</span>
                  {activeCategorySeo.relatedCategories.map((relCatId) => {
                    const relMeta = getCategoryMeta(relCatId);
                    if (!relMeta) return null;
                    return (
                      <a
                        key={relCatId}
                        href={`/categories/${relCatId}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleCategoryClick(relCatId);
                        }}
                        className="text-[#3B82F6] hover:underline"
                      >
                        {relMeta.name}
                      </a>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCategoryClick("all")}
            className={cn(
              "rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer",
              category === "all"
                ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#E5E7EB]"
                : "border-[#26364D] bg-[#142033] text-[#94A3B8]",
            )}
          >
            All ({TOOLS_REGISTRY.length})
          </button>
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryClick(cat.id)}
              className={cn(
                "rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer",
                category === cat.id
                  ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#E5E7EB]"
                  : "border-[#26364D] bg-[#142033] text-[#94A3B8]",
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#94A3B8]">Status:</span>
          {(["all", "implemented", "coming-soon"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={cn(
                "rounded-md border px-2.5 py-1 capitalize cursor-pointer",
                statusFilter === status
                  ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#E5E7EB]"
                  : "border-[#26364D] bg-[#0F1B2D] text-[#94A3B8]",
              )}
            >
              {status === "implemented" ? "Ready" : status.replace("-", " ")}
            </button>
          ))}
          <span className="ml-auto text-[#94A3B8]">
            Showing <strong className="text-[#E5E7EB]">{filtered.length}</strong>{" "}
            tools
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((tool) => {
            const Icon = tool.icon;
            const isFav = favorites.includes(tool.id);
            return (
              <Card
                key={tool.id}
                className="flex flex-col justify-between transition-colors hover:border-[#3B82F6]/60"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <Icon className="h-4 w-4 text-[#3B82F6]" />
                    <div className="flex items-center gap-1.5">
                      <Badge
                        variant={
                          tool.status === "implemented" ? "success" : "outline"
                        }
                      >
                        {tool.status === "implemented" ? "Ready" : "Coming Soon"}
                      </Badge>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(tool.id)}
                        aria-label="Toggle favorite"
                        className="rounded p-1 hover:bg-[#0F1B2D] cursor-pointer"
                      >
                        <Star
                          className={cn(
                            "h-3.5 w-3.5",
                            isFav
                              ? "fill-amber-400 text-amber-400"
                              : "text-[#94A3B8]",
                          )}
                        />
                      </button>
                    </div>
                  </div>
                  <CardTitle className="mt-2 text-sm">{tool.name}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed">
                    {tool.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant={tool.status === "implemented" ? "default" : "outline"}
                    size="sm"
                    asChild
                    className="w-full"
                  >
                    <a
                      href={tool.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("tools", tool.id);
                      }}
                    >
                      Open Workspace
                    </a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Developer Guides (on Explore page) */}
        {!isDirectoryView && category === "all" && (
          <section className="mt-14 border-t border-[#26364D] pt-10">
            <div className="mb-6 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#3B82F6]" />
              <div>
                <h2 className="text-xl font-semibold text-[#E5E7EB]">
                  JSON Guides &amp; Developer Notes
                </h2>
                <p className="text-xs text-[#94A3B8]">
                  Practical references for syntax rules, formatting, data types,
                  and local API debugging.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {EXPLORE_GUIDES.map((guide) => (
                <Card key={guide.id} className="flex flex-col justify-between">
                  <CardHeader>
                    <CardTitle className="text-base">{guide.title}</CardTitle>
                    <CardDescription className="text-xs">
                      {guide.summary}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-xs leading-relaxed text-[#94A3B8]">
                    {guide.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {guide.codeExample && (
                      <pre className="overflow-x-auto rounded-md border border-[#26364D] bg-[#0B1424] p-3 font-mono text-[11px] text-[#E5E7EB]">
                        <code>{guide.codeExample}</code>
                      </pre>
                    )}
                    <div className="pt-1">
                      <a
                        href={`/tools/${guide.relatedToolId}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate("tools", guide.relatedToolId);
                        }}
                        className="inline-flex items-center gap-1.5 font-medium text-[#3B82F6] hover:underline"
                      >
                        <span>{guide.relatedToolLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
