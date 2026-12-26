import { useState } from "react";
import { Github, Moon, Search, Settings2, Sun, Menu, X } from "lucide-react";
import logoSvg from "../../../assest/logo.svg";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";

export type AppPage = "home" | "workspace" | "tools" | "explore" | "about";

interface TopNavProps {
  currentPage: AppPage;
  theme: "dark" | "light";
  onNavigate: (page: AppPage, toolId?: string) => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  onToggleTheme: () => void;
}

const NAV_ITEMS: Array<{ id: AppPage; label: string }> = [
  { id: "home", label: "Home" },
  { id: "workspace", label: "Workspace" },
  { id: "explore", label: "All Tools" },
];

export function TopNav({ currentPage, theme, onNavigate, onOpenSearch, onOpenSettings, onToggleTheme }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shortcutLabel = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";
  const activePage = currentPage === "tools" ? "workspace" : currentPage === "explore" ? "explore" : currentPage;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--app-bg)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--app-bg)]/85">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-5">
          <button type="button" onClick={() => onNavigate("home")} aria-label="JSON Doctor home" className="flex shrink-0 items-center gap-2.5 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
            <img src={logoSvg} alt="" className="h-8 w-8 object-contain" />
            <span className="hidden text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:inline">JSON Doctor</span>
          </button>
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <button key={item.id} type="button" onClick={() => onNavigate(item.id)} aria-current={activePage === item.id ? "page" : undefined} className={cn("rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]", activePage === item.id ? "bg-[var(--surface-muted)] text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)]")}>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" onClick={onOpenSearch} className="hidden w-56 justify-between bg-[var(--surface)] text-[var(--text-secondary)] sm:inline-flex">
            <span className="inline-flex items-center gap-2"><Search className="h-3.5 w-3.5" /> Search tools and actions</span>
            <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px]">{shortcutLabel}</kbd>
          </Button>
          <Button variant="ghost" size="icon" onClick={onOpenSearch} aria-label="Open command palette" className="sm:hidden"><Search className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon" onClick={onOpenSettings} aria-label="Open favorites, recent tools, and settings" title="Quick panel"><Settings2 className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</Button>
          <Button variant="ghost" size="icon" asChild className="hidden sm:inline-flex"><a href="https://github.com/ghanextech/json-doctor" target="_blank" rel="noreferrer" aria-label="GitHub repository"><Github className="h-4 w-4" /></a></Button>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen((open) => !open)} aria-expanded={mobileOpen} aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}>{mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</Button>
        </div>
      </div>
      {mobileOpen && <nav aria-label="Mobile navigation" className="border-t border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-2 md:hidden">
        {NAV_ITEMS.map((item) => <button key={item.id} type="button" onClick={() => { onNavigate(item.id); setMobileOpen(false); }} aria-current={activePage === item.id ? "page" : undefined} className={cn("block w-full rounded-md px-3 py-2.5 text-left text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]", activePage === item.id ? "bg-[var(--surface-muted)] text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]")}>{item.label}</button>)}
        <button type="button" onClick={() => { onNavigate("about"); setMobileOpen(false); }} className="block w-full rounded-md px-3 py-2.5 text-left text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]">About JSON Doctor</button>
      </nav>}
    </header>
  );
}
