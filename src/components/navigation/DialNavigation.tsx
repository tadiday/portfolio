"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, List, MessageCircle, Shrink } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import "./dial.css";

export type DialLink = { label: string; href: string };

type DialNavigationProps = {
  links: readonly DialLink[];
  activeSection: string;
  onNavigate: (section: string) => void;
  aiOpen: boolean;
  onAIToggle: () => void;
  onViewToggle: () => void;
};

const ticks = Array.from({ length: 180 }, (_, index) => {
  const angle = (index * 2 * Math.PI) / 180;
  const major = index % 6 === 0;
  const radius = 174;
  const inner = radius - (major ? 14 : 7);
  return {
    x1: 180 + Math.sin(angle) * radius,
    y1: Math.cos(angle) * radius,
    x2: 180 + Math.sin(angle) * inner,
    y2: Math.cos(angle) * inner,
    major,
  };
});

function isTextInput(element: Element | null) {
  return element instanceof HTMLElement &&
    (element.matches("input, textarea, select") || element.isContentEditable);
}

export default function DialNavigation({ links, activeSection, onNavigate, aiOpen, onAIToggle, onViewToggle }: DialNavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sectionsOpen, setSectionsOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [progress, setProgress] = useState(0);
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const sectionsTriggerRef = useRef<HTMLButtonElement>(null);
  const focusSectionsOnOpen = useRef(false);
  const focusMenuOnOpen = useRef(false);
  const activeIndex = Math.max(0, links.findIndex((link) => link.href.slice(1) === activeSection));
  const current = links[activeIndex];
  // Longer labels get more room on both sides of the dial.
  const totalCharacters = links.reduce((total, link) => total + link.label.length, 0);
  const characterAngle = Math.min(3, 180 / Math.max(totalCharacters, 1));
  const baseGap = (360 - characterAngle * totalCharacters) / links.length;
  const angles = links.map(() => 0);
  for (let index = 1; index < links.length; index++) {
    angles[index] = angles[index - 1] + baseGap + characterAngle * (links[index - 1].label.length + links[index].label.length) / 2;
  }
  const positionIndex = Math.min(Math.floor(progress), links.length - 1);
  const nextAngle = angles[positionIndex + 1] ?? 360;
  const rotation = angles[positionIndex] + (nextAngle - angles[positionIndex]) * (progress - positionIndex);

  useEffect(() => {
    let frame = 0;
    function updateProgress() {
      frame = 0;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const positions = links.map((link, index) => {
        const section = document.getElementById(link.href.slice(1));
        if (!section) return null;
        if (index === 0) return 0;
        if (index === links.length - 1) return maxScroll;
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        return Math.min(maxScroll, Math.max(0, sectionTop - window.innerHeight * 0.32));
      });
      const marker = window.scrollY;
      let value = 0;
      for (let index = 0; index < positions.length - 1; index++) {
        const start = positions[index];
        const end = positions[index + 1];
        if (start === null || end === null || end <= start) continue;
        if (marker >= end) value = index + 1;
        else if (marker >= start) {
          value = index + (marker - start) / (end - start);
          break;
        } else break;
      }
      if (maxScroll > 0 && marker >= maxScroll) value = links.length - 1;
      setProgress(value);
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    }
    function onFocusIn(event: FocusEvent) {
      setEditing(isTextInput(event.target instanceof Element ? event.target : null));
    }
    function onFocusOut() {
      window.setTimeout(() => setEditing(isTextInput(document.activeElement)), 0);
    }
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [links]);

  useEffect(() => {
    if (menuOpen && focusMenuOnOpen.current) {
      panelRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    }
  }, [menuOpen]);

  useEffect(() => {
    if (sectionsOpen && focusSectionsOnOpen.current) {
      menuRef.current?.querySelector<HTMLAnchorElement>('a[aria-current="location"]')?.focus();
    }
  }, [sectionsOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setSectionsOpen(false);
        setMenuOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (sectionsOpen) {
        setSectionsOpen(false);
        sectionsTriggerRef.current?.focus();
      } else {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, sectionsOpen]);

  function navigate(event: React.MouseEvent<HTMLAnchorElement>, link: DialLink) {
    setSectionsOpen(false);
    setMenuOpen(false);
    onNavigate(link.href.slice(1));
    if (event.detail > 0) event.currentTarget.blur();
  }

  return (
    <nav ref={navRef} className={`dial-navigation ${editing || aiOpen ? "dial-navigation-hidden" : ""}`} aria-label="Section navigation" aria-hidden={editing || aiOpen} inert={editing || aiOpen}>
      <div className="dial-shell">
        <svg className="dial-scale" viewBox="0 0 360 180" aria-hidden="true">
          <g transform={`rotate(${rotation} 180 0)`}>
            {ticks.map((tick, index) => <line key={index} x1={tick.x1} y1={tick.y1} x2={tick.x2} y2={tick.y2} stroke="currentColor" strokeWidth={tick.major ? 2 : 1} strokeOpacity={tick.major ? .85 : .35} />)}
          </g>
          <path className="dial-pointer" d="M 175 174 L 185 174 L 180 162 Z" />
        </svg>
        <svg className="dial-labels" viewBox="0 0 360 180" aria-label="Sections">
          <defs>
            <path id="dial-label-arc" d="M 43 0 A 137 137 0 0 0 317 0" />
            <path id="dial-number-arc" d="M 23 0 A 157 157 0 0 0 337 0" />
          </defs>
          {links.map((link, index) => {
            const rawAngle = angles[index] - rotation;
            const angle = ((rawAngle + 180) % 360 + 360) % 360 - 180;
            const outsideVisibleHalf = Math.abs(angle) >= 85;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => navigate(event, link)}
                className="dial-section"
                aria-label={`Go to ${link.label}`}
                aria-hidden={outsideVisibleHalf || undefined}
                tabIndex={outsideVisibleHalf ? -1 : undefined}
                aria-current={link.href.slice(1) === activeSection ? "location" : undefined}
              >
                <g transform={`rotate(${-angle} 180 0)`} opacity={Math.max(0, Math.min(1, (85 - Math.abs(angle)) / 30))}>
                  <text className="dial-section-name"><textPath href="#dial-label-arc" startOffset="50%" textAnchor="middle">{link.label}</textPath></text>
                  <text className="dial-section-number"><textPath href="#dial-number-arc" startOffset="50%" textAnchor="middle">{String(index + 1).padStart(2, "0")}</textPath></text>
                </g>
              </Link>
            );
          })}
        </svg>
        <button ref={triggerRef} type="button" className="dial-menu-trigger" aria-expanded={menuOpen} aria-controls={menuOpen ? "dial-panel" : undefined} aria-label={`Open navigation and utilities, current section: ${current.label}`} onClick={(event) => { focusMenuOnOpen.current = event.detail === 0; if (menuOpen) setSectionsOpen(false); setMenuOpen((open) => !open); }}><ChevronDown aria-hidden="true" /></button>
      </div>
      {menuOpen && (
        <div ref={panelRef} id="dial-panel" className="dial-panel">
          <div className="dial-menu-actions">
            <button ref={sectionsTriggerRef} type="button" onClick={(event) => { focusSectionsOnOpen.current = event.detail === 0; setSectionsOpen((open) => !open); }} aria-expanded={sectionsOpen} aria-controls={sectionsOpen ? "dial-sections" : undefined} aria-label={sectionsOpen ? "Close sections" : "Show sections"} title={sectionsOpen ? "Close sections" : "Show sections"}><List size={18} aria-hidden="true" /></button>
            <button type="button" onClick={() => { setSectionsOpen(false); setMenuOpen(false); onViewToggle(); }} aria-label="Switch to compact view" title="Switch to compact view"><Shrink size={18} aria-hidden="true" /></button>
            <ThemeToggle />
            <button type="button" onClick={() => { setSectionsOpen(false); setMenuOpen(false); onAIToggle(); }} aria-label="Open Peter AI" title="Open Peter AI" aria-expanded={aiOpen}><MessageCircle size={18} aria-hidden="true" /></button>
          </div>
          {sectionsOpen && (
            <ul ref={menuRef} id="dial-sections" className="dial-menu" aria-label="All sections">
              {links.map((link, index) => <li key={link.href}><Link href={link.href} onClick={(event) => navigate(event, link)} aria-current={link.href.slice(1) === activeSection ? "location" : undefined}><span>{String(index + 1).padStart(2, "0")}</span>{link.label}</Link></li>)}
            </ul>
          )}
        </div>
      )}
    </nav>
  );
}
