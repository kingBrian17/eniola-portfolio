import React from "react";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolioData.js";

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { label: "Works", href: "#projects" },
  { label: "About", href: "#story" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative w-full border-t border-ash-line bg-ash py-10 text-ink">
      <div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row md:px-12">
        <div className="text-center md:text-left">
          <p className="font-serif text-xl font-medium tracking-tight text-ink">
            {PROFILE.brandMark}
          </p>
          <p className="mt-1 text-xs text-ink">
            &copy; {CURRENT_YEAR} {PROFILE.fullName}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer Navigation">
          <ul className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-ink">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => onNavigate(e, link.href)}
                  className="rounded py-1 transition-opacity hover:opacity-75"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#top"
          onClick={(e) => onNavigate(e, "#top")}
          className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 text-[11px] font-semibold tracking-wide text-[var(--color-badge-icon)] shadow-sm transition-colors hover:bg-charcoal-soft"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
