import { useState } from "react";
import {
  Github,
  Menu,
  Search,
  X,
} from "lucide-react";
import logoSvg from "../../../assest/logo.svg";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";

export type AppPage = "home" | "tools" | "explore" | "about";

interface TopNavProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage, toolId?: string) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: Array<{ id: AppPage; label: string }> = [
  { id: "home", label: "Home" },
  { id: "tools", label: "Tools" },
  { id: "explore", label: "Explore" },
  { id: "about", label: "About Us" },
];

export function TopNav({ currentPage, onNavigate, onOpenSearch }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#26364D] bg-[#0B1220]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
          >
            <img
              src={logoSvg}
              alt="JSON Doctor logo"
              className="h-9 w-9 shrink-0 rounded-lg object-contain"
            />
            <span className="text-sm font-semibold tracking-tight text-[#E5E7EB]">
              JSON Doctor
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer",
                  currentPage === item.id
                    ? "bg-[#142033] text-[#E5E7EB] border border-[#26364D]"
                    : "text-[#94A3B8] hover:bg-[#142033]/60 hover:text-[#E5E7EB]",
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenSearch}
            className="hidden sm:inline-flex w-52 justify-between text-[#94A3B8] bg-[#0F1B2D]"
          >
            <span className="inline-flex items-center gap-2">
              <Search className="h-3.5 w-3.5" />
              <span>Search 71 tools...</span>
            </span>
            <kbd className="rounded border border-[#26364D] bg-[#0B1220] px-1.5 py-0.5 text-[10px] font-mono">
              Ctrl K
            </kbd>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenSearch}
            aria-label="Search tools"
            className="sm:hidden"
          >
            <Search className="h-4 w-4" />
          </Button>

          <Button variant="ghost" size="icon" asChild>
            <a
              href="https://github.com/ghanextech/json-doctor"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
            >
              <Github className="h-4 w-4" />
            </a>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#26364D] bg-[#0F1B2D] px-4 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  setMobileOpen(false);
                }}
                className={cn(
                  "rounded-md px-3 py-2 text-left text-sm font-medium transition-colors cursor-pointer",
                  currentPage === item.id
                    ? "bg-[#142033] text-[#E5E7EB]"
                    : "text-[#94A3B8] hover:bg-[#142033]/60 hover:text-[#E5E7EB]",
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
