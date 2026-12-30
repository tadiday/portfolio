"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { List, Maximize2, MessageCircle, Shrink, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import DialNavigation from "./DialNavigation";
import "./desktop-header.css";
import {
  PopupTriggerCorners,
  popupTriggerClassName,
} from "@/components/ui/DashboardPrimitives";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Life", href: "#life" },
  { label: "Contact", href: "#contact" },
];

type HeaderProps = {
  aiOpen: boolean;
  onAIToggle: () => void;
  compact: boolean;
  onViewToggle: () => void;
};

function ViewToggle({
  compact = false,
  onToggle,
  mobile = false,
}: {
  compact?: boolean;
  onToggle: () => void;
  mobile?: boolean;
}) {
  const Icon = compact ? Maximize2 : Shrink;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={compact}
      aria-label={compact ? "Switch to full view" : "Switch to compact view"}
      title={compact ? "Switch to full view" : "Switch to compact view"}
      className={
        compact
          ? "group compact-view-toggle"
          : `group relative grid place-items-center border border-[var(--border-strong)] bg-[var(--header-bg)] text-[var(--header-text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${mobile ? "size-13" : "size-10"}`
      }
    >
      <Icon
        className={mobile ? "size-5" : "size-3.5"}
        strokeWidth={1.6}
        aria-hidden="true"
      />
      {compact && <span>Full view</span>}
      {compact && <PopupTriggerCorners />}
    </button>
  );
}

function CompactHeader({ aiOpen, onAIToggle, onViewToggle }: HeaderProps) {
  return (
    <header className="compact-header">
      <div className="compact-header-inner">
        <a
          href="#home"
          className="group compact-wordmark"
          aria-label="Peter Cao, back to top"
        >
          <span>
            PC<span className="text-[var(--accent)]">/</span>
          </span>
          <span className="compact-wordmark-label">
            Portfolio <span>/</span> Compact
          </span>
          <PopupTriggerCorners />
        </a>
        <nav className="compact-navigation" aria-label="Primary navigation">
          <a href="#experience">
            <span aria-hidden="true">01</span>Experience
          </a>
          <a href="#projects">
            <span aria-hidden="true">02</span>Projects
          </a>
          <a href="#contact">
            <span aria-hidden="true">05</span>Contact
          </a>
        </nav>
        <div className="compact-header-actions">
          <ViewToggle compact onToggle={onViewToggle} />
          <ThemeToggle />
          <button
            type="button"
            onClick={onAIToggle}
            aria-expanded={aiOpen}
            aria-label={aiOpen ? "Close Peter AI" : "Open Peter AI"}
            className="group compact-ai-toggle"
          >
            <PopupTriggerCorners />
            {aiOpen ? "X" : "AI"}
          </button>
        </div>
      </div>
      <nav className="compact-mobile-navigation" aria-label="Compact sections">
        {[
          ["Home", "#home"], ["Experience", "#experience"], ["Projects", "#projects"],
          ["Education", "#education"], ["Skills", "#skills"], ["Contact", "#contact"],
        ].map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
    </header>
  );
}

function PrimaryNavigation({
  activeSection,
  onNavigate,
}: {
  activeSection: string;
  onNavigate: (section: string) => void;
}) {
  return (
    <nav className="h-full" aria-label="Primary navigation">
      <ul className="grid h-full grid-cols-6 border-y border-r border-[var(--border-strong)]">
        {navigationLinks.map(({ label, href }, index) => {
          const sectionId = href.slice(1);
          const isActive = activeSection === sectionId;

          return (
            <li className="relative min-w-0" key={label}>
              <Link
                href={href}
                aria-label={label}
                onClick={() => onNavigate(sectionId)}
                aria-current={isActive ? "page" : undefined}
                className={`group relative flex h-full flex-col justify-center border-l border-[var(--border-strong)] px-1 font-mono uppercase transition-colors duration-150 min-[420px]:px-2 min-[1100px]:px-4 ${
                  isActive
                    ? "bg-[var(--accent-fill)] text-[var(--on-accent-fill)]"
                    : "bg-[var(--header-bg)] text-[var(--header-text)] hover:z-10 hover:bg-[var(--surface-raised)] hover:text-[var(--accent)] hover:shadow-[inset_0_0_0_1px_var(--accent)]"
                }`}
              >
                <span className="mb-0.5 text-[7px] font-semibold leading-none tracking-[0.12em] opacity-70 min-[1100px]:mb-1 min-[1100px]:text-[10px]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="truncate text-[8px] font-medium leading-none min-[420px]:text-[9px] sm:text-xs min-[1100px]:text-sm">
                  {label === "Experience" ? (
                    <>
                      <span className="sm:hidden">Exp.</span>
                      <span className="hidden sm:inline">Experience</span>
                    </>
                  ) : (
                    label
                  )}
                </span>
                {isActive && (
                  <>
                    <span className="absolute left-1.5 top-1.5 h-1.5 w-1.5 border-l-2 border-t-2 border-[var(--on-accent-fill)]" />
                    <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 border-r-2 border-t-2 border-[var(--on-accent-fill)]" />
                  </>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function SectionSelector({
  activeSection,
  onNavigate,
}: {
  activeSection: string;
  onNavigate: (section: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const focusMenuOnOpen = useRef(false);

  useEffect(() => {
    if (!open) return;

    if (focusMenuOnOpen.current) {
      menuRef.current?.querySelector<HTMLAnchorElement>('a[aria-current="location"]')?.focus();
    }

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="desktop-sections">
      <button
        ref={triggerRef}
        type="button"
        className="desktop-sections-trigger"
        aria-expanded={open}
        aria-controls={open ? "desktop-sections-menu" : undefined}
        aria-label={open ? "Close sections" : "Show sections"}
        title={open ? "Close sections" : "Show sections"}
        onClick={(event) => {
          focusMenuOnOpen.current = event.detail === 0;
          setOpen((previous) => !previous);
        }}
      >
        <List size={18} aria-hidden="true" />
      </button>
      {open && (
        <nav ref={menuRef} id="desktop-sections-menu" className="desktop-sections-menu" aria-label="All sections">
          <ul>
            {navigationLinks.map(({ label, href }, index) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={href.slice(1) === activeSection ? "location" : undefined}
                  onClick={(event) => {
                    setOpen(false);
                    onNavigate(href.slice(1));
                    if (event.detail === 0) triggerRef.current?.focus();
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>{label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

function AILauncher({
  open,
  onToggle,
  onViewToggle,
  activeSection,
  onNavigate,
}: {
  open: boolean;
  onToggle: () => void;
  onViewToggle: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}) {
  return (
    <div className="desktop-header-actions hidden items-center justify-end gap-2 border-y border-r border-[var(--border-strong)] bg-[var(--header-bg)] px-3 min-[1100px]:col-start-3 min-[1100px]:flex min-[1100px]:border-l">
      <SectionSelector activeSection={activeSection} onNavigate={onNavigate} />
      <ViewToggle onToggle={onViewToggle} />
      <ThemeToggle />
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={`${open ? "Close" : "Open"} Peter AI`}
        title={`${open ? "Close" : "Open"} Peter AI`}
        className={`${popupTriggerClassName} grid size-10 place-items-center border border-[var(--accent)] bg-[var(--header-bg)] font-mono text-[11px] font-black uppercase tracking-[0.12em] text-[var(--accent)] hover:bg-[var(--surface-raised)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]`}
      >
        <PopupTriggerCorners />
        {open ? <X size={18} aria-hidden="true" /> : <MessageCircle size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}

export default function Header({
  aiOpen,
  onAIToggle,
  compact,
  onViewToggle,
}: HeaderProps) {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (compact) return;
    let frameId = 0;

    function updateActiveSection() {
      frameId = 0;
      const activationLine = window.innerHeight * 0.32;
      let currentSection = navigationLinks[0].href.slice(1);

      for (const { href } of navigationLinks) {
        const sectionId = href.slice(1);
        const section = document.getElementById(sectionId);

        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentSection = sectionId;
        }
      }

      const contact = document.getElementById("contact");
      if (
        contact &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2 &&
        contact.getBoundingClientRect().top < window.innerHeight
      ) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    }

    function scheduleUpdate() {
      if (!frameId) frameId = window.requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [compact]);

  if (compact) {
    return (
      <CompactHeader
        aiOpen={aiOpen}
        onAIToggle={onAIToggle}
        compact={compact}
        onViewToggle={onViewToggle}
      />
    );
  }

  return (
    <>
      <motion.header
        className="full-header fixed inset-x-0 top-0 z-50 h-[var(--home-header-height)] bg-transparent px-2 pt-1.5"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <svg className="desktop-header-bridge" viewBox="0 0 300 110" aria-hidden="true">
          <path className="desktop-header-bridge-fill" d="M0 0H300V59.5C242 59.5 231 59.5 215 76A100 100 0 0 1 85 76C69 59.5 58 59.5 0 59.5Z" />
          <path className="desktop-header-bridge-edge" d="M0 59.5C58 59.5 69 59.5 85 76A100 100 0 0 0 215 76C231 59.5 242 59.5 300 59.5" />
        </svg>
        <div className="desktop-header-inner mx-auto grid h-[calc(var(--home-header-height)-6px)] w-full max-w-[1440px] grid-cols-1 min-[1100px]:max-w-none min-[1100px]:grid-cols-[220px_minmax(0,1fr)_220px]">
          <Link href="#home" className="desktop-header-wordmark" aria-label="Portfolio, back to home">
            <span aria-hidden="true" />Portfolio / 2026
          </Link>
          <div className="h-full min-[1100px]:hidden">
            <PrimaryNavigation activeSection={activeSection} onNavigate={setActiveSection} />
          </div>
          <AILauncher
            open={aiOpen}
            onToggle={onAIToggle}
            onViewToggle={onViewToggle}
            activeSection={activeSection}
            onNavigate={setActiveSection}
          />
        </div>
      </motion.header>
      <div className="desktop-dial hidden min-[1100px]:block">
        <DialNavigation links={navigationLinks} activeSection={activeSection} onNavigate={setActiveSection} aiOpen={aiOpen} />
      </div>
      <div className="fixed bottom-[9.5rem] right-6 z-[200] min-[1100px]:hidden">
        <ViewToggle onToggle={onViewToggle} mobile />
      </div>
    </>
  );
}
