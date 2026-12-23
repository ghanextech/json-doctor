import { Github, Globe, Mail } from "lucide-react";
import logoSvg from "../../../assest/logo.svg";
import type { AppPage } from "./TopNav";

interface FooterProps {
  onNavigate: (page: AppPage, toolId?: string) => void;
}

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ghanex-tech/" },
  { label: "X", href: "https://x.com/ghanextech" },
  { label: "YouTube", href: "https://www.youtube.com/@GhanexTech" },
  { label: "Instagram", href: "https://www.instagram.com/ghanextech/" },
  { label: "Facebook", href: "https://www.facebook.com/ghanextech/" },
  { label: "Clutch", href: "https://clutch.co/profile/ghanex-tech" },
  { label: "Crunchbase", href: "https://www.crunchbase.com/organization/ghanextech" },
  { label: "GoodFirms", href: "https://www.goodfirms.co/company/ghanex-tech" },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#26364D] bg-[#0F1B2D] pb-24 pt-10 text-sm text-[#94A3B8]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#E5E7EB] font-semibold">
            <img
              src={logoSvg}
              alt="JSON Doctor logo"
              className="h-6 w-6 shrink-0 object-contain"
            />
            <span>JSON Doctor</span>
          </div>
          <p className="text-xs leading-relaxed">
            An open-source developer utility under{" "}
            <strong className="text-[#E5E7EB]">Ghanex Open</strong>, the
            open-source organization of{" "}
            <strong className="text-[#E5E7EB]">Ghanex Tech</strong>.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E5E7EB]">
            Workspace
          </h4>
          <ul className="space-y-1.5 text-xs">
            <li>
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="hover:text-[#E5E7EB] cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("tools", "json-validator")}
                className="hover:text-[#E5E7EB] cursor-pointer"
              >
                JSON Validator
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("tools", "json-formatter")}
                className="hover:text-[#E5E7EB] cursor-pointer"
              >
                JSON Formatter
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("explore")}
                className="hover:text-[#E5E7EB] cursor-pointer"
              >
                Explore All 71 Tools
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E5E7EB]">
            Open Source &amp; Docs
          </h4>
          <ul className="space-y-1.5 text-xs">
            <li>
              <a
                href="https://github.com/ghanextech/json-doctor"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#E5E7EB]"
              >
                <Github className="h-3.5 w-3.5" />
                JSON Doctor Repository
              </a>
            </li>
            <li>
              <a
                href="https://github.com/ghanextech/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E5E7EB]"
              >
                Ghanex Open on GitHub
              </a>
            </li>
            <li>
              <a
                href="https://github.com/ghanextech/json-doctor/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E5E7EB]"
              >
                Contributing Guide
              </a>
            </li>
            <li>
              <a
                href="https://github.com/ghanextech/json-doctor/blob/main/PRIVACY.md"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E5E7EB]"
              >
                Privacy Policy (Apache-2.0)
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E5E7EB]">
            Ghanex Tech
          </h4>
          <ul className="space-y-1.5 text-xs">
            <li>
              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="hover:text-[#E5E7EB] cursor-pointer"
              >
                About Us
              </button>
            </li>
            <li>
              <a
                href="https://ghanextech.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#E5E7EB]"
              >
                <Globe className="h-3.5 w-3.5" />
                ghanextech.com
              </a>
            </li>
            <li>
              <a
                href="mailto:ghanextech@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-[#E5E7EB]"
              >
                <Mail className="h-3.5 w-3.5" />
                ghanextech@gmail.com
              </a>
            </li>
          </ul>
          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-[11px]">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E5E7EB]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
