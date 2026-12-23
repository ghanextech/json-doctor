import {
  Clock,
  Github,
  Home,
  LayoutGrid,
  Moon,
  Search,
  Settings,
  Star,
  Sun,
} from "lucide-react";
import { FloatingDock, type FloatingDockItem } from "../ui/floating-dock";
import type { AppPage } from "./TopNav";

interface AppFloatingDockProps {
  currentPage: AppPage;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onNavigate: (page: AppPage, toolId?: string) => void;
  onOpenSearch: () => void;
  onOpenQuickPanel: (tab: "favorites" | "recent" | "settings") => void;
}

export function AppFloatingDock({
  currentPage,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenSearch,
  onOpenQuickPanel,
}: AppFloatingDockProps) {
  const items: FloatingDockItem[] = [
    {
      title: "Home",
      icon: <Home className="h-full w-full" />,
      onClick: () => onNavigate("home"),
      active: currentPage === "home",
    },
    {
      title: "All Tools",
      icon: <LayoutGrid className="h-full w-full" />,
      onClick: () => onNavigate("explore"),
      active: currentPage === "explore",
    },
    {
      title: "Search",
      icon: <Search className="h-full w-full" />,
      onClick: onOpenSearch,
    },
    {
      title: "Favorites",
      icon: <Star className="h-full w-full" />,
      onClick: () => onOpenQuickPanel("favorites"),
    },
    {
      title: "Recently Used",
      icon: <Clock className="h-full w-full" />,
      onClick: () => onOpenQuickPanel("recent"),
    },
    {
      title: "Settings",
      icon: <Settings className="h-full w-full" />,
      onClick: () => onOpenQuickPanel("settings"),
    },
    {
      title: theme === "dark" ? "Light Mode" : "Dark Mode",
      icon:
        theme === "dark" ? (
          <Sun className="h-full w-full" />
        ) : (
          <Moon className="h-full w-full" />
        ),
      onClick: onToggleTheme,
    },
    {
      title: "GitHub",
      icon: <Github className="h-full w-full" />,
      href: "https://github.com/ghanextech/json-doctor",
      external: true,
    },
  ];

  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-30 -translate-x-1/2 max-md:left-auto max-md:right-4 max-md:translate-x-0">
      <div className="pointer-events-auto">
        <FloatingDock items={items} />
      </div>
    </div>
  );
}
