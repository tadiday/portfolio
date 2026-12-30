"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import {
  Archive,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  FileText,
  FolderGit2,
  Gauge,
  Github,
  Globe2,
  Play,
  X,
} from "lucide-react";
import {
  CornerMarks,
  DashboardLabel,
  DashboardPanel,
  DashboardTag,
} from "@/components/ui/DashboardPrimitives";
import {
  archivedProjects,
  projects as projectData,
  type ProjectIcon,
} from "@/data/projects";
import { useEscapeKey } from "@/hooks/useEscapeKey";

const projectIcons = {
  folder: FolderGit2,
  globe: Globe2,
  gauge: Gauge,
} satisfies Record<ProjectIcon, typeof FolderGit2>;

const projects = projectData.map((project) => ({
  ...project,
  Icon: projectIcons[project.icon],
}));

function Label({ children }: React.ComponentProps<typeof DashboardLabel>) {
  return (
    <DashboardLabel className="text-xs font-bold">{children}</DashboardLabel>
  );
}

type ProjectItem = (typeof projects)[number];

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const projectNumber = projects.findIndex((item) => item.title === project.title) + 1;
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    return () => {
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="relative max-h-[calc(100svh-24px)] w-full max-w-[1320px] overflow-y-auto border border-[var(--border-strong)] bg-[var(--background)] px-5 pb-5 pt-16 text-[var(--text)] shadow-[var(--panel-shadow)] sm:max-h-[calc(100svh-48px)] sm:px-7 sm:pb-7"
        initial={{ opacity: 0, y: 16, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <CornerMarks />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="group absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center border border-[var(--border)] bg-[var(--surface)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--hover-surface)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <X className="h-4 w-4 transition-transform duration-150 group-hover:rotate-90" />
        </button>
        <div className="grid gap-7 lg:h-[590px] lg:grid-cols-[minmax(0,.68fr)_minmax(0,1.32fr)]">
          <div className="min-w-0 lg:overflow-y-auto lg:border-r lg:border-[var(--border-muted)] lg:pb-6 lg:pr-7 [scrollbar-color:var(--border-strong)_transparent] [scrollbar-width:thin]">
            <div className="flex items-center gap-3 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              <span className="text-[var(--home-accent)]">Project dossier</span>
              <span className="h-px w-6 bg-[var(--border)]" aria-hidden="true" />
              <span>
                {String(projectNumber).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-4 font-[var(--font-chakra-petch)] text-[clamp(2.3rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.035em]"
            >
              {project.title}
            </h2>
            <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--home-accent)]">
              {project.category} · {project.kind}
            </p>
            <p className="mt-5 max-w-[52ch] text-sm font-medium leading-6 text-[var(--text-secondary)]">
              {project.description}
            </p>
            <div className="mt-7 border-t border-[var(--border-muted)] pt-5">
              <Label>Technologies</Label>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <DashboardTag
                    key={tech}
                    className="bg-[var(--surface)] py-1.5 text-[9px] font-semibold text-[var(--text-secondary)]"
                  >
                    {tech}
                  </DashboardTag>
                ))}
              </div>
            </div>
            <div className="mt-7 border-t border-[var(--border-muted)] pt-5">
              <Label>Key features</Label>
              <ul className="mt-3 grid gap-2">
                {project.features.map((feature, index) => (
                  <li
                    key={feature}
                    className="grid grid-cols-[24px_1fr] items-center border border-[var(--border-muted)] bg-[var(--surface)] px-3 py-2.5 text-xs leading-5 text-[var(--text-secondary)]"
                  >
                    <span className="font-mono text-[9px] font-bold text-[var(--home-accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-7 grid gap-px overflow-hidden border border-[var(--border-muted)] bg-[var(--border-muted)] sm:grid-cols-2">
              <div className="bg-[var(--background)] p-4">
                <Label>Challenge</Label>
                <p className="mt-3 text-xs leading-5 text-[var(--text-secondary)]">
                  {project.challenge}
                </p>
              </div>
              <div className="bg-[var(--background)] p-4">
                <Label>Learning</Label>
                <p className="mt-3 text-xs leading-5 text-[var(--text-secondary)]">
                  {project.learning}
                </p>
              </div>
            </div>
          </div>
          <div className="min-w-0 self-start bg-[var(--surface)] p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              <span>{project.preview ? "Recorded preview / MP4" : "Project preview"}</span>
              <span className="flex items-center gap-2">
                <span
                  className={`h-1.5 w-1.5 ${
                    project.preview
                      ? "bg-[var(--success)] shadow-[0_0_7px_var(--success-glow)]"
                      : "bg-[var(--text-muted)]"
                  }`}
                />
                {project.preview ? "Available" : "Pending"}
              </span>
            </div>
            <div className="relative grid aspect-video w-full place-items-center overflow-hidden border border-[var(--border-strong)] bg-[#0b0d0f]">
              {project.preview ? (
                <video
                  muted
                  controls
                  playsInline
                  preload="none"
                  poster={project.poster || undefined}
                  aria-label={`${project.title} video preview`}
                  className="absolute inset-0 h-full w-full object-contain"
                >
                  <source src={project.preview} type="video/mp4" />
                </video>
              ) : (
                <div className="grid place-items-center gap-5 text-center">
                  <project.Icon
                    className="h-20 w-20 text-[var(--home-accent)]"
                    strokeWidth={1.2}
                  />
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
                    Preview coming soon
                  </p>
                </div>
              )}
              <CornerMarks />
            </div>
            <div className="grid gap-px border-x border-b border-[var(--border-strong)] bg-[var(--border-muted)] font-mono uppercase sm:grid-cols-[.7fr_1.1fr_1.3fr]">
              <div className="bg-[var(--background)] p-4">
                <p className="text-[8px] text-[var(--text-muted)]">Date</p>
                <p className="mt-1 text-[11px] font-bold">{project.date}</p>
              </div>
              <div className="bg-[var(--background)] p-4">
                <p className="text-[8px] text-[var(--text-muted)]">Role</p>
                <p className="mt-1 text-[11px] font-bold">{project.role}</p>
              </div>
              <div className="flex items-center gap-2 bg-[var(--background)] p-3 sm:justify-end">
                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-2 border border-[var(--accent)] bg-[var(--accent-fill)] px-3 text-[9px] font-bold text-[var(--on-accent-fill)] transition-opacity hover:opacity-85"
                  >
                    View live <ArrowRight className="h-3 w-3" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-2 border border-[var(--border)] px-3 text-[9px] font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Github className="h-3 w-3" /> GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ProjectArchive() {
  return (
    <DashboardPanel className="mt-8 p-5 sm:p-6">
      <details className="group/archive">
        <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 font-mono focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-3">
            <Archive className="h-4 w-4 text-[var(--home-accent)]" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--home-accent)]">{"// Project archive"}</span>
            <span className="text-xs font-bold text-[var(--text-muted)]">({String(archivedProjects.length).padStart(2, "0")})</span>
          </span>
          <span className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-muted)]">
            Earlier work <ChevronDown className="h-4 w-4 transition-transform group-open/archive:rotate-180" aria-hidden="true" />
          </span>
        </summary>
        <div className="mt-5 divide-y divide-[var(--border-muted)] border-t border-[var(--border-muted)]">
          {archivedProjects.map((project, index) => (
            <a key={project.title} href={project.href} target="_blank" rel="noreferrer" className="group grid gap-3 py-5 transition-colors hover:bg-[var(--hover-surface-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] sm:grid-cols-[50px_minmax(0,1fr)_150px_65px] sm:items-center sm:px-2">
              <span className="font-mono text-xs font-bold text-[var(--text-muted)]">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="min-w-0 text-lg font-bold text-[var(--text-primary)]">{project.title}</h3>
              <span className="font-mono text-xs font-bold uppercase text-[var(--text-muted)]">{project.category}</span>
              <span className="flex items-center justify-between gap-3 font-mono text-xs font-bold text-[var(--text-muted)] sm:justify-end">{project.year}<ExternalLink className="h-3.5 w-3.5 text-[var(--home-accent)]" aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </details>
    </DashboardPanel>
  );
}

function ProjectCard({ project, index, onOpen }: { project: ProjectItem; index: number; onOpen: () => void }) {
  const [showVideo, setShowVideo] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const reversed = index % 2 === 1;

  return (
    <article className={`grid items-center gap-6 border-b border-[var(--border-muted)] py-7 sm:gap-8 sm:py-9 lg:gap-10 ${reversed ? "lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]" : "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]"}`}>
      <div className={`relative min-w-0 ${reversed ? "lg:order-2" : ""}`}>
        <div className="relative grid aspect-video w-full place-items-center overflow-hidden rounded-md border border-[var(--border-strong)] bg-[var(--surface-raised)]">
          {showVideo && project.preview ? (
            <video autoPlay muted controls playsInline preload="metadata" poster={project.poster} aria-label={`${project.title} video preview`} className="absolute inset-0 h-full w-full object-contain">
              <source src={project.preview} type="video/mp4" />
            </video>
          ) : project.poster && !posterFailed ? (
            <Image src={project.poster} alt={`${project.title} ${project.posterKind === "illustration" ? "concept illustration" : "project preview"}`} fill unoptimized sizes="(min-width: 1024px) 55vw, 90vw" onError={() => setPosterFailed(true)} className={project.posterKind === "illustration" ? "object-cover" : "object-contain"} />
          ) : (
            <div className="grid justify-items-center gap-3 px-6 text-center text-[var(--text-secondary)]">
              <project.Icon className="h-12 w-12 text-[var(--home-accent)]" strokeWidth={1.2} aria-hidden="true" />
              <p className="font-mono text-xs font-bold uppercase tracking-[0.12em]">Preview coming soon</p>
            </div>
          )}
          {project.posterKind === "illustration" && !posterFailed && !showVideo && <span className="absolute bottom-3 left-3 bg-black/75 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-white">Concept illustration</span>}
        </div>
      </div>
      <div className={`min-w-0 ${reversed ? "lg:order-1" : ""}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
          <span><span className="text-[var(--home-accent)]">{String(index + 1).padStart(2, "0")}</span> / {project.category}</span>
          <span>{project.date}</span>
        </div>
        <h3 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">{project.title}</h3>
        <p className="mt-4 max-w-[52ch] text-base leading-7 text-[var(--text-secondary)]">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => <DashboardTag key={tech} className="text-[var(--text-secondary)]">{tech}</DashboardTag>)}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onOpen} aria-label={`View details for ${project.title}`} className="inline-flex min-h-11 items-center gap-3 border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 font-mono text-xs font-bold uppercase text-[var(--background)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-fill)] hover:text-[var(--on-accent-fill)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">View details <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
          {project.preview && <button type="button" onClick={() => setShowVideo((value) => !value)} aria-label={`${showVideo ? "Stop" : "Play"} ${project.title} preview`} aria-pressed={showVideo} className="inline-flex min-h-11 items-center gap-2 border border-[var(--border-strong)] px-4 font-mono text-xs font-bold uppercase text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"><Play className="h-4 w-4" aria-hidden="true" />{showVideo ? "Close preview" : "Play preview"}</button>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  useEscapeKey(Boolean(selected), () => setSelected(null));

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative z-30 min-h-screen overflow-hidden bg-[var(--background)] px-4 pb-8 pt-6 text-[var(--text)] sm:px-6 lg:px-8">
      <motion.div className="mx-auto w-full max-w-[1440px]" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.55 }}>
        <div className="section-title-grid relative grid gap-6 px-4 py-7 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,.75fr)] lg:items-center lg:gap-10">
          <CornerMarks />
          <div className="min-w-0">
            <h2 id="projects-title" className="hero-name section-title">PROJECTS</h2>
            <p className="mt-5 font-mono text-sm font-bold uppercase tracking-[0.14em] text-[var(--home-accent)]">{"// Things I've built"}</p>
            <p className="mt-4 max-w-[65ch] font-mono text-sm font-medium leading-6 text-[var(--text-secondary)]">A collection of personal projects and experiments. Each one taught me something new and pushed me to grow as a developer.</p>
          </div>
          <div className="border border-[var(--border-muted)] bg-[var(--surface)] p-4 sm:p-5">
            <Label>Selected work</Label>
            <div className="mt-4 grid grid-cols-3 gap-3 font-mono">
              {[
                ["Projects", projects.length],
                ["Web", projects.filter((project) => project.category === "Web application").length],
                ["Archived", archivedProjects.length],
              ].map(([label, count]) => (
                <div key={label}>
                  <p className="text-xl font-bold text-[var(--text-primary)]">{String(count).padStart(2, "0")}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-muted)] pt-4">
              <a href="https://github.com/tadiday" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 border border-[var(--border-strong)] px-3 font-mono text-xs font-bold uppercase text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"><Github className="h-4 w-4" aria-hidden="true" /> GitHub <ExternalLink className="h-3 w-3" aria-hidden="true" /></a>
              <a href="/assets/documents/resume.pdf" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 border border-[var(--border-strong)] px-3 font-mono text-xs font-bold uppercase text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"><FileText className="h-4 w-4" aria-hidden="true" /> Resume</a>
            </div>
          </div>
        </div>
        <div className="mt-5 border-t border-[var(--border-muted)]">
          {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} onOpen={() => setSelected(project)} />)}
        </div>
        <ProjectArchive />
      </motion.div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
