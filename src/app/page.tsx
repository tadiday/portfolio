"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import Header from "@/components/navigation/Header";
import Home from "@/components/Home";
import About from "@/components/About";
import Project from "@/components/project/Projects";
import Experience from "@/components/Experience";
import PersonalInterests from "@/components/about/PersonalInterests";
import Contact from "@/components/Contact";
import AIChat from "@/components/ai/AIChat";
import CompactPortfolio from "@/components/compact/CompactPortfolio";

const risingBlocks = [
  { height: "50vh", start: 0.08, end: 0.58 },
  { height: "62vh", start: 0.05, end: 0.54 },
  { height: "72vh", start: 0.02, end: 0.5 },
  { height: "62vh", start: 0.05, end: 0.54 },
  { height: "50vh", start: 0.08, end: 0.58 },
] as const;

function RisingBlock({
  progress,
  block,
  index,
  marker,
}: {
  progress: MotionValue<number>;
  block: (typeof risingBlocks)[number];
  index: number;
  marker?: { number: string; label: string };
}) {
  const y = useTransform(
    progress,
    [0, block.start, block.end],
    ["100%", "100%", "0%"],
  );

  return (
    <motion.span
      className="relative block w-full border-t border-[var(--border)]"
      style={{ height: block.height, y, backgroundColor: "var(--section-bg)" }}
    >
      <span className="math-transition-scale" aria-hidden="true" />
      <span className="absolute left-2 top-2 h-2 w-2 border-l border-t border-[var(--home-accent)]" />
      <span className="absolute right-2 top-2 font-mono text-[8px] font-bold text-[var(--home-accent)]">
        0{index + 1}
      </span>
      {index === 2 && marker && (
        <div className="absolute left-1/2 top-4 flex h-8 w-[230px] -translate-x-1/2 items-center justify-center font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--home-accent)]">
          <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-[var(--border-strong)]" />
          <span className="absolute right-0 top-0 h-2 w-2 border-r border-t border-[var(--border-strong)]" />
          <span className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-[var(--border-strong)]" />
          <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-[var(--border-strong)]" />
          <span>
            {"// "}
            {marker.number} — {marker.label}
          </span>
        </div>
      )}
    </motion.span>
  );
}

function BrutalistSectionTransition({
  progress,
  number,
  label,
}: {
  progress: MotionValue<number>;
  number: string;
  label: string;
}) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 -top-[72vh] z-20 grid h-[72vh] grid-cols-5 items-end overflow-hidden"
      aria-hidden="true"
    >
      {risingBlocks.map((block, index) => (
        <RisingBlock
          key={index}
          progress={progress}
          block={block}
          index={index}
          marker={index === 2 ? { number, label } : undefined}
        />
      ))}
    </div>
  );
}

function TransitionSection({
  children,
  id,
  number,
  label,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  number: string;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={ref} id={id} className={`relative z-30 grid ${className}`}>
      <BrutalistSectionTransition
        progress={scrollYProgress}
        number={number}
        label={label}
      />
      {children}
    </div>
  );
}

export default function Main() {
  const [aiOpen, setAiOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const requestedView = new URLSearchParams(window.location.search).get(
      "view",
    );
    if (requestedView === "compact" || requestedView === "full") {
      setCompact(requestedView === "compact");
      try {
        localStorage.setItem("portfolio-view", requestedView);
      } catch {
        // URL-based previews work without browser storage.
      }
      return;
    }
    try {
      setCompact(localStorage.getItem("portfolio-view") === "compact");
    } catch {
      // The view toggle also works when browser storage is unavailable.
    }
  }, []);

  function toggleView() {
    const nextCompact = !compact;
    setCompact(nextCompact);
    const url = new URL(window.location.href);
    url.searchParams.set("view", nextCompact ? "compact" : "full");
    url.hash = "";
    window.history.replaceState(window.history.state, "", url);
    try {
      localStorage.setItem("portfolio-view", nextCompact ? "compact" : "full");
    } catch {
      // Storage is optional; the URL still preserves the selected view.
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <div className="relative w-full max-w-screen bg-[var(--section-bg)] text-[var(--text)]">
      <Header
        aiOpen={aiOpen}
        onAIToggle={() => setAiOpen((open) => !open)}
        compact={compact}
        onViewToggle={toggleView}
      />

      {compact ? (
        <CompactPortfolio />
      ) : (
        <div id="home" className="grid bg-[var(--section-bg)]">
          <Home />
          <TransitionSection id="about" number="02" label="About">
            <About />
          </TransitionSection>
          <TransitionSection number="03" label="Projects" className="mt-[30vh]">
            <Project />
          </TransitionSection>
          <TransitionSection
            number="04"
            label="Experience"
            className="mt-[30vh]"
          >
            <Experience />
          </TransitionSection>
          <TransitionSection
            id="life"
            number="05"
            label="Life"
            className="espresso-section"
          >
            <div className="relative z-30 bg-[var(--section-bg)] px-4 pb-8 pt-6 text-[var(--text-primary)] sm:px-6 lg:px-8">
              <div className="mx-auto w-full max-w-[1440px]">
                <PersonalInterests />
              </div>
            </div>
          </TransitionSection>
          <TransitionSection
            number="06"
            label="Contact"
            className="espresso-section"
          >
            <Contact />
          </TransitionSection>
        </div>
      )}
      <AIChat
        open={aiOpen}
        onOpenChange={setAiOpen}
        showMobileControls={!compact}
      />
    </div>
  );
}
