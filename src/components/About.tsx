"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Globe2,
  MapPin,
  RadioTower,
} from "lucide-react";
import {
  SiDocker,
  SiGit,
  SiJavascript,
  SiJunit5,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPython,
  SiReact,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import {
  CornerMarks,
  DashboardButton,
  DashboardLabel,
  DashboardPanel,
} from "@/components/ui/DashboardPrimitives";
import ContributionActivity from "@/components/activity/ContributionActivity";
import { getExperienceDateRange } from "@/lib/experience";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";

const skills = [
  ["React.js", SiReact],
  ["JavaScript", SiJavascript],
  ["TypeScript", SiTypescript],
  ["Python", SiPython],
  ["MySQL", SiMysql],
  ["Node.js", SiNodedotjs],
  ["Docker", SiDocker],
  ["Java", SiOpenjdk],
  ["Git", SiGit],
  ["JUnit", SiJunit5],
] as const;

const learningTopics = [
  ["WebSockets", RadioTower],
  ["Next.js", SiNextdotjs],
  ["Vue.js", SiVuedotjs],
  ["AWS", FaAws],
] as const;

function Panel({
  children,
  className = "",
}: React.ComponentProps<typeof DashboardPanel>) {
  return (
    <DashboardPanel className={`p-5 lg:p-6 ${className}`}>
      {children}
    </DashboardPanel>
  );
}

function Label({
  children,
  className = "",
}: React.ComponentProps<typeof DashboardLabel>) {
  return (
    <DashboardLabel className={`text-xs font-semibold ${className}`}>
      {children}
    </DashboardLabel>
  );
}

function TabButton({
  active,
  children,
  onClick,
  className = "",
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
  className?: string;
}) {
  return (
    <DashboardButton
      aria-pressed={active}
      className={`inline-flex items-center px-3 py-2 text-xs font-semibold tracking-[0.07em] ${
        active
          ? "border-[var(--accent)] bg-[var(--accent-fill)] text-[var(--on-accent-fill)] hover:text-[var(--on-accent-fill)]"
          : "text-[var(--text-secondary)]"
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </DashboardButton>
  );
}

function AboutIntro() {
  return (
    <div className="relative flex min-w-0 flex-col justify-center px-4 py-6 sm:px-7 xl:py-5">
      <CornerMarks />
      <h2 id="about-title" className="hero-name section-title">
        ABOUT
      </h2>
      <p className="mt-4 font-mono text-sm font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
        {"// Get to know me"}
      </p>
      <p className="mt-4 max-w-[52ch] font-mono text-[13px] font-medium leading-6 text-[var(--text-soft)]">
        I&apos;m a software engineer who enjoys turning complex problems into
        clean, reliable web experiences. I recently graduated from Virginia
        Tech, where I worked on system optimization, automation tools, and
        user-interface development.
      </p>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> Washington, DC</span>
        <span className="inline-flex items-center gap-2"><Globe2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> English &amp; Vietnamese</span>
      </div>
    </div>
  );
}

function QuickStats() {
  const stats = [
    ["Projects built", "5+"],
    ["Internships", "2"],
    ["Degree earned", "B.S."],
  ];

  return (
    <Panel className="h-full p-4 lg:p-5">
      <Label>Quick stats</Label>
      <div className="mt-4">
        {stats.map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between border-b border-[var(--border-muted)] py-2.5 font-mono uppercase"
          >
            <span className="text-xs font-semibold text-[var(--text-soft)]">
              {label}
            </span>
            <span className="text-base font-bold text-[var(--text-primary)]">
              {value}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-5 border-l-2 border-[var(--accent)] pl-3 font-mono uppercase">
        <p className="text-[10px] font-semibold tracking-[0.08em] text-[var(--text-secondary)]">
          Currently pursuing
        </p>
        <p className="mt-1 text-[13px] font-bold text-[var(--text-primary)]">
          M.S. Computer Science
        </p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          George Mason University
        </p>
      </div>
    </Panel>
  );
}

function LatestNews() {
  const [activeTab, setActiveTab] = useState<"project" | "experience">(
    "project",
  );
  const isProject = activeTab === "project";
  const latestExperience = experiences[0];
  const latestProject = projects[0];
  const views = [
    {
      id: "project",
      title: latestProject.title,
      metadata: "Personal project · Latest release · Aug 2026",
      description: latestProject.description,
    },
    {
      id: "experience",
      title: latestExperience.title,
      metadata: `${latestExperience.company} · ${latestExperience.type} · ${getExperienceDateRange(latestExperience)}`,
      description: latestExperience.bullets[0],
    },
  ] as const;

  return (
    <Panel className="h-full min-h-[220px]">
      <div className="flex items-center gap-1 border-b border-[var(--border-muted)] pb-3">
        <TabButton active={isProject} onClick={() => setActiveTab("project")}>
          Latest project
        </TabButton>
        <TabButton
          active={!isProject}
          onClick={() => setActiveTab("experience")}
        >
          Latest experience
        </TabButton>
      </div>
      <div className="grid">
        {views.map((view) => {
          const active = activeTab === view.id;
          return (
            <div key={view.id} className={`col-start-1 row-start-1 ${active ? "" : "invisible"}`} aria-hidden={!active} inert={!active}>
              <div className="min-h-[122px] pt-4">
                <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">{view.title}</h3>
                <p className="mt-1 font-mono text-[11px] font-semibold uppercase text-[var(--accent)]">{view.metadata}</p>
                <p className="mt-2 line-clamp-2 text-xs font-medium leading-5 text-[var(--text-soft)]">{view.description}</p>
              </div>
              {view.id === "project" && (
                <div className="mt-3 border-t border-[var(--border-muted)] pt-3">
                  <p className="font-mono text-xs text-[var(--text-secondary)]">{latestProject.tech.slice(0, 3).join(" / ")}</p>
                  <a href="#projects" className="mt-3 inline-flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent)] underline-offset-4 hover:underline">View projects <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function SkillsPanel() {
  const [activeTab, setActiveTab] = useState<"skills" | "learning">("skills");

  return (
    <Panel className="flex h-full flex-col">
      <div className="flex items-center gap-1 border-b border-[var(--border-muted)] pb-3">
        <TabButton
          active={activeTab === "skills"}
          onClick={() => setActiveTab("skills")}
        >
          Top skills
        </TabButton>
        <TabButton
          active={activeTab === "learning"}
          onClick={() => setActiveTab("learning")}
        >
          Currently learning
        </TabButton>
      </div>
      {activeTab === "skills" ? (
        <div className="mt-3 grid flex-1 auto-rows-fr grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-5">
          {skills.map(([label, Icon]) => (
            <div
              key={label}
              className="relative grid min-h-[60px] place-items-center border border-[var(--border-strong)] p-2"
            >
              <Icon
                className="text-xl text-[var(--accent)]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
                {label}
              </span>
              <CornerMarks />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-3 grid flex-1 auto-rows-fr grid-cols-2 gap-2">
          {learningTopics.map(([label, Icon]) => (
            <div
              key={label}
              className="relative grid min-h-[60px] place-items-center border border-[var(--border-strong)] p-2"
            >
              <Icon
                className="text-xl text-[var(--accent)]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
                {label}
              </span>
              <CornerMarks />
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}

export default function About() {
  return (
    <section
      className="relative z-30 min-h-screen overflow-hidden bg-[var(--section-bg)] px-4 pb-8 pt-[calc(var(--home-header-height)+32px)] text-[var(--text-primary)] sm:px-6 lg:px-8"
      aria-labelledby="about-title"
    >
      <motion.div
        className="relative mx-auto w-full max-w-[1440px] space-y-5"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55 }}
      >
        <section className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <AboutIntro />
          <QuickStats />
        </section>
        <section className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <SkillsPanel />
          <LatestNews />
        </section>
        <ContributionActivity />
      </motion.div>
    </section>
  );
}
