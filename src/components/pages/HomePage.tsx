import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Minimize2,
  Search,
  Sparkles as SparklesIcon,
  Upload,
  Volume2,
  VolumeX,
} from "lucide-react";
import heroVideo from "../../../assest/hero_section.mp4";
import {
  TOOL_CATEGORIES,
  TOOLS_REGISTRY,
  type ToolCategoryId,
} from "../../data/toolsRegistry";
import {
  formatJson,
  minifyJson,
  type FormatOptions,
  type ValidationResult,
} from "../../parser/jsonDoctor";
import { SparklesCore } from "../ui/sparkles";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Input } from "../ui/input";
import { DiagnosticsPanel } from "../workspace/DiagnosticsPanel";
import { BROKEN_SAMPLE, VALID_SAMPLE } from "../workspace/ToolWorkspace";
import { Footer } from "../layout/Footer";
import type { AppPage } from "../layout/TopNav";
import { cn } from "../../lib/utils";

const HERO_AUDIO_PLAYED_KEY = "json-doctor:hero-audio-played";

interface HomePageProps {
  input: string;
  output: string;
  indent: FormatOptions["indent"];
  sortKeys: boolean;
  validation: ValidationResult;
  onInputChange: (val: string) => void;
  onOutputChange: (val: string) => void;
  onNavigate: (page: AppPage, toolId?: string) => void;
  onOpenSearch: () => void;
  onSelectCategoryInExplore: (cat: ToolCategoryId) => void;
}

export function HomePage({
  input,
  output,
  indent,
  sortKeys,
  validation,
  onInputChange,
  onOutputChange,
  onNavigate,
  onOpenSearch,
  onSelectCategoryInExplore,
}: HomePageProps) {
  const [exploreQuery, setExploreQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ToolCategoryId | "all">("all");
  const [copied, setCopied] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isLooping, setIsLooping] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let alreadyPlayed = false;
    try {
      alreadyPlayed = localStorage.getItem(HERO_AUDIO_PLAYED_KEY) === "1";
    } catch {
      alreadyPlayed = false;
    }

    if (alreadyPlayed) {
      video.muted = true;
      video.loop = true;
      setIsMuted(true);
      setIsLooping(true);
      video.play().catch(() => {});
      return;
    }

    // First visit: attempt unmuted playback once; fall back to muted loop if browser blocks it.
    video.loop = false;
    video.muted = false;
    video
      .play()
      .then(() => {
        setIsMuted(false);
        try {
          localStorage.setItem(HERO_AUDIO_PLAYED_KEY, "1");
        } catch {
          // ignore storage errors
        }
      })
      .catch(() => {
        video.muted = true;
        video.loop = true;
        setIsMuted(true);
        setIsLooping(true);
        video.play().catch(() => {});
      });
  }, []);

  const handleVideoEnded = () => {
    const video = videoRef.current;
    if (!video) return;
    // After the first playthrough with audio completes, mute automatically and loop silently.
    try {
      localStorage.setItem(HERO_AUDIO_PLAYED_KEY, "1");
    } catch {
      // ignore storage errors
    }
    video.muted = true;
    video.loop = true;
    setIsMuted(true);
    setIsLooping(true);
    video.play().catch(() => {});
  };

  const toggleAudio = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  const popularTools = useMemo(
    () => TOOLS_REGISTRY.filter((t) => t.popular),
    [],
  );

  const filteredTools = useMemo(() => {
    const q = exploreQuery.trim().toLowerCase();
    return TOOLS_REGISTRY.filter((tool) => {
      const matchesCategory =
        activeCategory === "all" || tool.category === activeCategory;
      const matchesQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.tags.some((tag) => tag.includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [exploreQuery, activeCategory]);

  const handleQuickFormat = () => {
    const res = formatJson(input, { indent, sortKeys });
    onOutputChange(res.ok ? res.output : "");
  };

  const handleQuickMinify = () => {
    const res = minifyJson(input);
    onOutputChange(res.ok ? res.output : "");
  };

  const handleQuickCopy = async () => {
    const text = output || (validation.valid ? input : "");
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onInputChange(reader.result);
        onOutputChange("");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-[#E5E7EB]">
      {/* Hero with Background Video + Aceternity UI Sparkles */}
      <section className="hero-video-section relative flex min-h-[500px] items-center justify-center overflow-hidden border-b border-[#26364D] bg-[#0B1220] py-14 sm:min-h-[560px] sm:py-20 lg:min-h-[620px] lg:py-24">
        <video
          ref={videoRef}
          src={heroVideo}
          autoPlay
          loop={isLooping}
          muted={isMuted}
          onEnded={handleVideoEnded}
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="pointer-events-none absolute inset-0">
          <div className="hero-scrim absolute inset-0 bg-[#0B1220]/65" />
          <SparklesCore
            id="hero-sparkles"
            background="transparent"
            minSize={0.6}
            maxSize={1.5}
            particleDensity={45}
            speed={0.6}
            particleColor="#3B82F6"
            className="h-full w-full"
          />
          <div className="hero-gradient absolute inset-0 bg-gradient-to-b from-[#0B1220]/50 via-[#0B1220]/40 to-[#0B1220]" />
        </div>

        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
          className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#26364D] bg-[#0F1B2D]/85 px-3 py-1.5 text-xs font-medium text-[#E5E7EB] backdrop-blur-md transition-colors hover:border-[#3B82F6] hover:bg-[#142033] cursor-pointer"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-[#94A3B8]" />
              <span className="hidden sm:inline">Sound Off · Click to Unmute</span>
              <span className="sm:hidden">Unmute</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#3B82F6]" />
              <span className="hidden sm:inline">Sound On</span>
              <span className="sm:hidden">Mute</span>
            </>
          )}
        </button>

        <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center">
          <p className="hero-foreground-text mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
            OPEN SOURCE · BROWSER-BASED TOOLS
          </p>
          <h1 className="hero-foreground-text text-3xl font-bold tracking-tight text-[#E5E7EB] drop-shadow-sm sm:text-5xl lg:text-6xl">
            Work with JSON. Without the hassle.
          </h1>
          <p className="hero-foreground-text mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#E5E7EB]/90 drop-shadow-xs sm:text-base">
            Validate JSON, inspect structures, fix syntax errors and convert data
            between formats using tools built for everyday development work.
          </p>

          <div className="mx-auto mt-7 flex w-full max-w-md items-center gap-2 sm:mt-8">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex h-11 w-full items-center justify-between rounded-lg border border-[#26364D] bg-[#0F1B2D]/90 px-3.5 text-sm text-[#94A3B8] backdrop-blur-md transition-colors hover:border-[#3B82F6]/60 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <Search className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                <span className="truncate">Search tools by name or function...</span>
              </span>
              <kbd className="ml-2 hidden shrink-0 rounded border border-[#26364D] bg-[#0B1220] px-1.5 py-0.5 text-[10px] font-mono sm:inline-block">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              onClick={() => onNavigate("explore")}
              className="w-full sm:w-auto"
            >
              Browse all tools
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => onNavigate("tools", "json-validator")}
              className="w-full bg-[#0F1B2D]/85 backdrop-blur-md sm:w-auto"
            >
              Validate JSON
            </Button>
          </div>
        </div>
      </section>

      {/* Main Working JSON Workspace Preview */}
      <section className="mx-auto max-w-[1400px] px-4 py-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-[#E5E7EB]">
              Quick JSON Workspace
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Live local processing powered by JSON Doctor&apos;s core engine.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("tools", "json-formatter")}
          >
            Open Full Studio Workspace
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="space-y-4 rounded-xl border border-[#26364D] bg-[#101B2E] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  onInputChange(VALID_SAMPLE);
                  onOutputChange("");
                }}
              >
                Sample JSON
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  onInputChange(BROKEN_SAMPLE);
                  onOutputChange("");
                }}
                className="text-amber-300"
              >
                Broken Sample
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json,text/plain"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-3.5 w-3.5" />
                Upload JSON
              </Button>
              <Button variant="outline" size="sm" onClick={handleQuickCopy}>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" onClick={handleQuickFormat}>
                <SparklesIcon className="h-3.5 w-3.5" />
                Format JSON
              </Button>
              <Button variant="secondary" size="sm" onClick={handleQuickMinify}>
                <Minimize2 className="h-3.5 w-3.5" />
                Minify JSON
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onOutputChange("")}
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#22C55E]" />
                Validate JSON
              </Button>
            </div>
          </div>

          <DiagnosticsPanel validation={validation} />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex flex-col overflow-hidden rounded-xl border border-[#26364D] bg-[#0B1424]">
              <div className="flex items-center justify-between border-b border-[#26364D] bg-[#142033] px-3.5 py-2 text-xs text-[#94A3B8]">
                <span className="font-medium text-[#E5E7EB]">Input JSON</span>
                <span className="font-mono">{input.split("\n").length} lines</span>
              </div>
              <textarea
                value={input}
                onChange={(e) => onInputChange(e.target.value)}
                spellCheck={false}
                aria-label="Quick workspace input JSON"
                className="h-64 w-full resize-none bg-[#0B1424] p-3.5 font-mono text-xs leading-relaxed text-[#E5E7EB] focus:outline-none"
              />
            </div>

            <div className="flex flex-col overflow-hidden rounded-xl border border-[#26364D] bg-[#0B1424]">
              <div className="flex items-center justify-between border-b border-[#26364D] bg-[#142033] px-3.5 py-2 text-xs text-[#94A3B8]">
                <span className="font-medium text-[#E5E7EB]">Output</span>
                <span className="font-mono">
                  {output ? `${output.split("\n").length} lines` : "Click Format or Minify"}
                </span>
              </div>
              <textarea
                value={output}
                readOnly
                spellCheck={false}
                aria-label="Quick workspace output JSON"
                placeholder="Formatted or minified JSON appears here..."
                className="h-64 w-full resize-none bg-[#0B1424] p-3.5 font-mono text-xs leading-relaxed text-[#22C55E] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5 Tool Categories */}
      <section className="mx-auto max-w-[1400px] px-4 py-10">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[#E5E7EB]">
            Tool Categories
          </h2>
          <p className="text-xs text-[#94A3B8]">
            Organized into five developer-focused categories across the 71-tool directory.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TOOL_CATEGORIES.map((category) => {
            const CatIcon = category.icon;
            const count = TOOLS_REGISTRY.filter(
              (t) => t.category === category.id,
            ).length;
            return (
              <Card
                key={category.id}
                className="flex flex-col justify-between transition-colors hover:border-[#3B82F6]/60"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/15 text-[#3B82F6]">
                      <CatIcon className="h-4 w-4" />
                    </span>
                    <Badge variant="secondary">{count} tools</Badge>
                  </div>
                  <CardTitle className="mt-3">{category.name}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onSelectCategoryInExplore(category.id)}
                    className="w-full justify-between"
                  >
                    <span>Explore {category.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Popular Tools */}
      <section className="mx-auto max-w-[1400px] px-4 py-10">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[#E5E7EB]">
            Popular Tools
          </h2>
          <p className="text-xs text-[#94A3B8]">
            Frequently used tools for daily API and payload debugging.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Card
                key={tool.id}
                className="flex flex-col justify-between transition-colors hover:border-[#3B82F6]/60"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-[#3B82F6]" />
                    <Badge
                      variant={tool.status === "implemented" ? "success" : "outline"}
                    >
                      {tool.status === "implemented" ? "Ready" : "Coming Soon"}
                    </Badge>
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
                    onClick={() => onNavigate("tools", tool.id)}
                    className="w-full"
                  >
                    Open Tool
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Explore All Tools */}
      <section className="mx-auto max-w-[1400px] px-4 py-10">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[#E5E7EB]">
              Explore All Tools ({TOOLS_REGISTRY.length})
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Filter by category or keyword to jump straight into any workspace.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#94A3B8]" />
            <Input
              value={exploreQuery}
              onChange={(e) => setExploreQuery(e.target.value)}
              placeholder="Filter tools by name or tag..."
              className="pl-9"
            />
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              activeCategory === "all"
                ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#E5E7EB]"
                : "border-[#26364D] bg-[#142033] text-[#94A3B8] hover:text-[#E5E7EB]",
            )}
          >
            All ({TOOLS_REGISTRY.length})
          </button>
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                activeCategory === cat.id
                  ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#E5E7EB]"
                  : "border-[#26364D] bg-[#142033] text-[#94A3B8] hover:text-[#E5E7EB]",
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onNavigate("tools", tool.id)}
                className="flex flex-col justify-between rounded-xl border border-[#26364D] bg-[#142033] p-4 text-left transition-colors hover:border-[#3B82F6]/60 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Icon className="h-4 w-4 text-[#3B82F6]" />
                    <Badge
                      variant={tool.status === "implemented" ? "success" : "outline"}
                    >
                      {tool.status === "implemented" ? "Ready" : "Coming Soon"}
                    </Badge>
                  </div>
                  <div className="mt-2.5 text-sm font-medium text-[#E5E7EB]">
                    {tool.name}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    {tool.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* How Browser-Based Processing & Open Source Work */}
      <section className="mx-auto max-w-[1400px] px-4 py-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Browser-Local Phase 1 Tools</CardTitle>
              <CardDescription className="text-xs leading-relaxed">
                Core JSON validation, formatting, minification, key sorting, and
                size analysis run in your browser memory with native JSON.parse
                and JSON.stringify. Your JSON input is not sent to a server.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Built for Everyday Debugging</CardTitle>
              <CardDescription className="text-xs leading-relaxed">
                Spot trailing commas, unclosed brackets, and quote mistakes with
                line and column numbers, focused code snippets, and practical hints.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Open Source under Ghanex Open</CardTitle>
              <CardDescription className="text-xs leading-relaxed">
                JSON Doctor is an Apache-2.0 project under Ghanex Open (Ghanex Tech).
                Browse the code, report edge cases, or contribute new local tools on{" "}
                <a
                  href="https://github.com/ghanextech/json-doctor"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#3B82F6] underline underline-offset-4"
                >
                  GitHub
                </a>
                .
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
