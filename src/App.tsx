import { useEffect, useMemo, useState } from "react";
import { formatJson, minifyJson, validateJson, type FormatOptions } from "./parser/jsonDoctor";
import {
  getCategoryMeta,
  getToolById,
  TOOLS_REGISTRY,
  type ToolCategoryId,
} from "./data/toolsRegistry";
import {
  CATEGORY_SEO_CONTENT,
  IMPLEMENTED_TOOL_SEO,
} from "./data/toolSeoContent";
import { applyPageSeo } from "./lib/seo";
import { TopNav, type AppPage } from "./components/layout/TopNav";
import { HomePage } from "./components/pages/HomePage";
import { ExplorePage } from "./components/pages/ExplorePage";
import { AboutPage } from "./components/pages/AboutPage";
import {
  ToolWorkspace,
  VALID_SAMPLE,
} from "./components/workspace/ToolWorkspace";
import {
  QuickPanelDialog,
  SearchDialog,
} from "./components/modals/QuickDialogs";

const FAVORITES_KEY = "json-doctor:favorites";
const RECENT_KEY = "json-doctor:recent";
const THEME_KEY = "json-doctor:theme";

interface ParsedRoute {
  page: AppPage;
  toolId: string;
  categoryId: ToolCategoryId | "all";
  isDirectoryRoot?: boolean;
}

function parseLocationPath(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") {
    return { page: "home", toolId: "json-validator", categoryId: "all" };
  }
  if (clean === "/about") {
    return { page: "about", toolId: "json-validator", categoryId: "all" };
  }
  if (clean === "/workspace") {
    return { page: "workspace", toolId: "json-validator", categoryId: "all" };
  }
  if (clean === "/explore") {
    return { page: "explore", toolId: "json-validator", categoryId: "all" };
  }
  if (clean === "/tools") {
    return {
      page: "explore",
      toolId: "json-validator",
      categoryId: "all",
      isDirectoryRoot: true,
    };
  }
  if (clean.startsWith("/categories/")) {
    const catId = clean.slice("/categories/".length) as ToolCategoryId;
    if (getCategoryMeta(catId)) {
      return { page: "explore", toolId: "json-validator", categoryId: catId };
    }
  }
  if (clean.startsWith("/tools/")) {
    const toolId = clean.slice("/tools/".length);
    if (getToolById(toolId)) {
      return { page: "tools", toolId, categoryId: "all" };
    }
  }
  return { page: "home", toolId: "json-validator", categoryId: "all" };
}

function loadStoredList(key: string, fallback: string[]): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const initialRoute = useMemo(
    () => parseLocationPath(window.location.pathname),
    [],
  );

  const [page, setPage] = useState<AppPage>(initialRoute.page);
  const [activeToolId, setActiveToolId] = useState<string>(initialRoute.toolId);
  const [exploreCategory, setExploreCategory] = useState<ToolCategoryId | "all">(
    initialRoute.categoryId,
  );
  const [isToolsDirectory, setIsToolsDirectory] = useState<boolean>(
    Boolean(initialRoute.isDirectoryRoot),
  );

  const [input, setInput] = useState<string>(VALID_SAMPLE);
  const [output, setOutput] = useState<string>("");
  const [indent, setIndent] = useState<FormatOptions["indent"]>(2);
  const [sortKeys, setSortKeys] = useState<boolean>(false);

  const [favorites, setFavorites] = useState<string[]>(() =>
    loadStoredList(FAVORITES_KEY, ["json-validator", "json-formatter"]),
  );
  const [recentIds, setRecentIds] = useState<string[]>(() =>
    loadStoredList(RECENT_KEY, ["json-validator"]),
  );

  const [searchOpen, setSearchOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickTab, setQuickTab] = useState<"favorites" | "recent" | "settings">(
    "favorites",
  );
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  const validation = useMemo(() => validateJson(input), [input]);
  const activeTool = useMemo(
    () => getToolById(activeToolId) ?? TOOLS_REGISTRY[0],
    [activeToolId],
  );

  useEffect(() => {
    const onPopState = () => {
      const next = parseLocationPath(window.location.pathname);
      setPage(next.page);
      setActiveToolId(next.toolId);
      setExploreCategory(next.categoryId);
      setIsToolsDirectory(Boolean(next.isDirectoryRoot));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.remove("dark");
      root.classList.add("light");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    if (page === "home") {
      applyPageSeo({
        title: "JSON Doctor — Work with JSON. Without the hassle.",
        description:
          "Validate JSON, inspect structures, fix syntax errors and convert data between formats using tools built for everyday development work.",
        path: "/",
      });
      return;
    }

    if (page === "about") {
      applyPageSeo({
        title: "About JSON Doctor — Ghanex Open & Ghanex Tech",
        description:
          "Learn about JSON Doctor, an open-source developer utility under Ghanex Open (Ghanex Tech), built for local JSON validation and formatting.",
        path: "/about",
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ],
      });
      return;
    }

    if (page === "explore") {
      if (exploreCategory !== "all") {
        const catMeta = getCategoryMeta(exploreCategory);
        const catSeo = CATEGORY_SEO_CONTENT[exploreCategory];
        applyPageSeo({
          title: catSeo.seoTitle,
          description: catSeo.metaDescription,
          path: `/categories/${exploreCategory}`,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
            { name: catMeta?.name ?? exploreCategory, path: `/categories/${exploreCategory}` },
          ],
        });
        return;
      }

      if (isToolsDirectory) {
        applyPageSeo({
          title: "All JSON Developer Tools Directory — JSON Doctor",
          description:
            "Browse JSON Doctor's developer tool directory across validators, formatters, viewers, converters, code generators, and workflow utilities.",
          path: "/tools",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
          ],
        });
        return;
      }

      applyPageSeo({
        title: "Explore JSON Guides & Developer Tools — JSON Doctor",
        description:
          "Practical JSON guides covering syntax errors, formatting, data types, and API payload debugging alongside JSON Doctor's tool directory.",
        path: "/explore",
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Explore", path: "/explore" },
        ],
      });
      return;
    }

    if (page === "tools" || page === "workspace") {
      const seo = IMPLEMENTED_TOOL_SEO[activeTool.id];
      const catMeta = getCategoryMeta(activeTool.category);
      applyPageSeo({
        title: seo?.seoTitle ?? `${activeTool.name} — JSON Doctor`,
        description: seo?.metaDescription ?? activeTool.description,
        path: page === "workspace" ? "/workspace" : `/tools/${activeTool.id}`,
        indexable: activeTool.status === "implemented",
        breadcrumbs: [
          { name: "Home", path: "/" },
          {
            name: catMeta?.name ?? "Tools",
            path: `/categories/${activeTool.category}`,
          },
          { name: activeTool.name, path: `/tools/${activeTool.id}` },
        ],
        appSchema:
          activeTool.status === "implemented"
            ? {
                name: activeTool.name,
                description: seo?.metaDescription ?? activeTool.description,
                category: catMeta?.name ?? "Developer Tools",
              }
            : undefined,
      });
    }
  }, [page, activeTool, exploreCategory, isToolsDirectory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const pushPath = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState(null, "", path);
    }
  };

  const recordRecent = (toolId: string) => {
    setRecentIds((prev) => {
      const next = [toolId, ...prev.filter((id) => id !== toolId)].slice(0, 8);
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleToggleFavorite = (toolId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(toolId)
        ? prev.filter((id) => id !== toolId)
        : [...prev, toolId];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleNavigate = (nextPage: AppPage, toolId?: string) => {
    if (nextPage === "home") {
      pushPath("/");
    } else if (nextPage === "workspace") {
      setActiveToolId((current) => getToolById(current)?.status === "implemented" ? current : "json-validator");
      pushPath("/workspace");
    } else if (nextPage === "about") {
      pushPath("/about");
    } else if (nextPage === "explore") {
      setExploreCategory("all");
      setIsToolsDirectory(true);
      pushPath("/tools");
    } else if (nextPage === "tools") {
      if (toolId) {
        setActiveToolId(toolId);
        recordRecent(toolId);
        pushPath(`/tools/${toolId}`);
      } else {
        setExploreCategory("all");
        setIsToolsDirectory(true);
        setPage("explore");
        pushPath("/tools");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectTool = (toolId: string) => {
    setActiveToolId(toolId);
    recordRecent(toolId);
    setPage("tools");
    pushPath(`/tools/${toolId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectCategoryInExplore = (category: ToolCategoryId | "all") => {
    if (category === "all") {
      setExploreCategory("all");
      setIsToolsDirectory(true);
      setPage("explore");
      pushPath("/tools");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setExploreCategory(category);
    setIsToolsDirectory(false);
    setPage("explore");
    pushPath(`/categories/${category}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRunAction = (action: "validate" | "format" | "minify" | "sort") => {
    if (action === "validate") {
      setOutput("");
      handleSelectTool("json-validator");
      return;
    }
    if (action === "minify") {
      const result = minifyJson(input);
      setOutput(result.ok ? result.output : "");
      handleSelectTool("json-minify");
      return;
    }
    const shouldSort = action === "sort" || sortKeys;
    const result = formatJson(input, { indent, sortKeys: shouldSort });
    setOutput(result.ok ? result.output : "");
    handleSelectTool(action === "sort" ? "json-sort" : "json-formatter");
  };

  return (
    <div className="min-h-screen bg-[var(--app-bg)] text-[var(--text-primary)]">
      <TopNav
        currentPage={page}
        theme={theme}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenSettings={() => { setQuickTab("settings"); setQuickOpen(true); }}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
      />

      {page === "home" && (
        <HomePage
          favorites={favorites}
          recentIds={recentIds}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenQuickPanel={(tab) => { setQuickTab(tab); setQuickOpen(true); }}
          onSelectCategoryInExplore={handleSelectCategoryInExplore}
        />
      )}

      {(page === "tools" || page === "workspace") && (
        <ToolWorkspace
          tool={activeTool}
          input={input}
          output={output}
          indent={indent}
          sortKeys={sortKeys}
          validation={validation}
          favorites={favorites}
          recentIds={recentIds}
          onInputChange={setInput}
          onOutputChange={setOutput}
          onIndentChange={setIndent}
          onSortKeysChange={setSortKeys}
          onToggleFavorite={handleToggleFavorite}
          onSelectTool={handleSelectTool}
          onNavigate={handleNavigate}
          onSelectCategory={handleSelectCategoryInExplore}
        />
      )}

      {page === "explore" && (
        <ExplorePage
          key={`${exploreCategory}-${isToolsDirectory}`}
          initialCategory={exploreCategory}
          isDirectoryView={isToolsDirectory}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onNavigate={handleNavigate}
          onSelectCategory={handleSelectCategoryInExplore}
        />
      )}

      {page === "about" && <AboutPage onNavigate={handleNavigate} />}

      <SearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        onSelectTool={handleSelectTool}
        favorites={favorites}
        recentIds={recentIds}
        onRunAction={handleRunAction}
      />

      <QuickPanelDialog
        open={quickOpen}
        tab={quickTab}
        favorites={favorites}
        recentIds={recentIds}
        indent={indent}
        sortKeys={sortKeys}
        onOpenChange={setQuickOpen}
        onTabChange={setQuickTab}
        onSelectTool={handleSelectTool}
        onIndentChange={setIndent}
        onSortKeysChange={setSortKeys}
      />
    </div>
  );
}

export default App;
