import {
  Bug,
  Code2,
  FileText,
  FolderGit2,
  Github,
  Globe,
  Layers,
  Lightbulb,
  Lock,
  Mail,
  MessageSquarePlus,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { Footer } from "../layout/Footer";
import type { AppPage } from "../layout/TopNav";

interface AboutPageProps {
  onNavigate: (page: AppPage, toolId?: string) => void;
}

const GHANEX_TECH_AREAS = [
  "Custom software and product development",
  "CRM, ERP and business applications",
  "AI, machine learning and LLM solutions",
  "Workflow automation and integrations",
  "Cloud platforms and engineering",
];

const COMMUNITY_WAYS = [
  { icon: FolderGit2, label: "Explore GitHub repositories" },
  { icon: Bug, label: "Report bugs" },
  { icon: MessageSquarePlus, label: "Suggest improvements" },
  { icon: Code2, label: "Contribute code" },
  { icon: FileText, label: "Improve documentation" },
  { icon: Lightbulb, label: "Propose new tools and product ideas" },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-[#0B1220] text-[#E5E7EB]">
      <div className="mx-auto max-w-5xl px-4 py-12 pb-24 space-y-10">
        {/* About JSON Doctor */}
        <section className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-[#E5E7EB]">
            About JSON Doctor
          </h1>
          <p className="text-sm leading-relaxed text-[#94A3B8]">
            <strong className="text-[#E5E7EB]">JSON Doctor</strong> is a
            practical developer utility platform built to validate, format,
            minify, diagnose, and explore JSON and related data formats. It
            helps backend engineers, frontend developers, QA teams, and students
            catch syntax errors with exact line and column diagnostics—without
            pasting sensitive API payloads into third-party servers.
          </p>

          <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <ShieldCheck className="h-5 w-5 text-[#22C55E]" />
                <CardTitle className="mt-2 text-sm">
                  Local Browser Processing
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs leading-relaxed text-[#94A3B8]">
                Phase 1 tools run 100% locally in your browser memory with zero
                network uploads or account requirements.
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <Layers className="h-5 w-5 text-[#3B82F6]" />
                <CardTitle className="mt-2 text-sm">
                  Practical Tool Suite
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs leading-relaxed text-[#94A3B8]">
                Structured around real developer workflows across validators,
                formatters, viewers, converters, and schema tools.
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <Lock className="h-5 w-5 text-[#3B82F6]" />
                <CardTitle className="mt-2 text-sm">
                  Optional Phase 2 AI
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs leading-relaxed text-[#94A3B8]">
                Planned AI Intelligence features remain strictly opt-in with
                personal API keys, explicit consent, and local validation.
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Our Organization & About Ghanex Open */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                Our Organization
              </Badge>
              <CardTitle className="mt-2">
                Ghanex Open &amp; Ghanex Tech
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs leading-relaxed text-[#94A3B8]">
              <p>
                JSON Doctor is an open-source project developed under{" "}
                <strong className="text-[#E5E7EB]">Ghanex Open</strong>, the
                open-source organization of{" "}
                <strong className="text-[#E5E7EB]">Ghanex Tech</strong>.
              </p>
              <p>
                While JSON Doctor maintains its own focused product identity as
                a developer workspace, it is backed by Ghanex Open&apos;s
                commitment to practical, accessible open-source software.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                About Ghanex Open
              </Badge>
              <CardTitle className="mt-2">
                Open-Source Engineering
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs leading-relaxed text-[#94A3B8]">
              <p>
                Ghanex Open focuses on building free, useful developer tools,
                encouraging open-source contributions, exploring AI and machine
                learning, and solving real-world engineering problems in the
                open.
              </p>
              <div className="pt-1">
                <Button variant="outline" size="sm" asChild>
                  <a
                    href="https://github.com/ghanextech/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github className="h-3.5 w-3.5" />
                    github.com/ghanextech
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* About Ghanex Tech */}
        <section>
          <Card className="bg-[#0F1B2D]">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Badge variant="outline" className="mb-2">
                    Parent Company
                  </Badge>
                  <CardTitle className="text-lg">About Ghanex Tech</CardTitle>
                </div>
                <span className="text-xs italic text-[#3B82F6]">
                  &ldquo;Software built around the way you work.&rdquo;
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-xs leading-relaxed text-[#94A3B8]">
              <p>
                <strong className="text-[#E5E7EB]">Ghanex Tech</strong> helps
                businesses turn ideas, manual processes, and complex
                requirements into useful software. Its areas of work include:
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {GHANEX_TECH_AREAS.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 rounded-md border border-[#26364D] bg-[#142033] px-3 py-2 text-[#E5E7EB]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 pt-1">
                <Button variant="outline" size="sm" asChild>
                  <a
                    href="https://ghanextech.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    ghanextech.com
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="mailto:ghanextech@gmail.com">
                    <Mail className="h-3.5 w-3.5" />
                    ghanextech@gmail.com
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Open Source & Community */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-[#E5E7EB]">
              Open Source &amp; Community
            </h2>
            <p className="mt-1 text-xs text-[#94A3B8]">
              JSON Doctor is licensed under the Apache License 2.0. Contributions
              from developers of all experience levels are welcome:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COMMUNITY_WAYS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-lg border border-[#26364D] bg-[#142033] px-3.5 py-3 text-xs text-[#E5E7EB]"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button onClick={() => onNavigate("tools", "json-validator")}>
              Open JSON Validator
            </Button>
            <Button variant="outline" asChild>
              <a
                href="https://github.com/ghanextech/json-doctor"
                target="_blank"
                rel="noreferrer"
              >
                <Github className="h-4 w-4" />
                JSON Doctor on GitHub
              </a>
            </Button>
          </div>
        </section>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
