"use client";

import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { ContactForm } from "@/components/Contact";
import { experiences, type ExperienceItem } from "@/data/experience";
import { archivedProjects, projects, type ProjectItem } from "@/data/projects";
import profile from "@/data/profile.json";
import skills from "@/data/skills.json";

const work = experiences.filter((item) => item.type !== "Education");
const selectedWork = work.filter(
  (item) =>
    ["Internship", "Part-time internship", "Co-op", "Contract"].includes(
      item.type,
    ) || item.title === "Undergraduate Teaching Assistant",
);
const additionalWork = work.filter((item) => !selectedWork.includes(item));
const education = experiences.filter(
  (item) =>
    item.type === "Education" && item.title !== "Advanced Studies Diploma",
);
const currentRole = work.find((item) => item.end === "Present");
const currentDegree = education.find((item) => item.end === "Present");

const socialLinks = [
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
  { label: "GitHub", href: profile.github, Icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/petercao03",
    Icon: Linkedin,
  },
];

function Section({
  id,
  number,
  title,
  note,
  children,
}: {
  id: string;
  number: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="compact-section"
      aria-labelledby={`${id}-title`}
    >
      <div className="compact-section-heading">
        <span className="compact-eyebrow">/{number}</span>
        <h2 id={`${id}-title`}>{title}</h2>
        {note && <p>{note}</p>}
      </div>
      <div className="compact-section-content">{children}</div>
    </section>
  );
}

function SocialLinks() {
  return socialLinks.map(({ label, href, Icon }) => (
    <a
      key={label}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="compact-text-link"
    >
      <Icon size={14} strokeWidth={1.6} aria-hidden="true" />
      {label}
      <ArrowUpRight size={12} aria-hidden="true" />
    </a>
  ));
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="compact-bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ExperienceEntry({ item }: { item: ExperienceItem }) {
  const moreBullets = item.bullets.slice(2);
  return (
    <article className="compact-entry">
      <div className="compact-entry-heading">
        <h3>{item.title}</h3>
        <span className="compact-date">
          {item.start} — {item.end}
        </span>
      </div>
      <div className="compact-entry-meta">
        <a href={item.link} target="_blank" rel="noopener noreferrer">
          {item.company}
          <ArrowUpRight size={11} aria-hidden="true" />
        </a>
        <span className="compact-role-type">{item.type}</span>
      </div>
      <BulletList items={item.bullets.slice(0, 2)} />
      {moreBullets.length > 0 && (
        <details className="compact-details compact-entry-details">
          <summary>
            More about this role <ChevronDown size={12} aria-hidden="true" />
          </summary>
          <BulletList items={moreBullets} />
          <p className="compact-tech">{item.skills.join(" · ")}</p>
        </details>
      )}
    </article>
  );
}

function ProjectEntry({ project }: { project: ProjectItem }) {
  return (
    <article className="compact-entry compact-project">
      <div className="compact-entry-heading">
        <h3>{project.title}</h3>
        <span className="compact-date">{project.date}</span>
      </div>
      <p className="compact-project-description">{project.description}</p>
      <p className="compact-tech">{project.tech.join(" · ")}</p>
      <div className="compact-project-actions">
        <details className="compact-details compact-project-details">
          <summary>
            Project details <ChevronDown size={12} aria-hidden="true" />
          </summary>
          <div className="compact-project-detail-body">
            <p className="compact-eyebrow">
              {project.role} / {project.kind}
            </p>
            <BulletList items={project.features} />
            <p>
              <strong>The challenge.</strong> {project.challenge}
            </p>
            <p>
              <strong>What I learned.</strong> {project.learning}
            </p>
          </div>
        </details>
        <div className="compact-project-links">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="compact-text-link"
            >
              Source <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="compact-text-link"
            >
              Visit site <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function CompactPortfolio() {
  return (
    <main id="home" className="compact-portfolio">
      <header className="compact-intro">
        <div className="compact-intro-topline">
          <p className="compact-eyebrow">
            <span className="compact-accent-line" /> Software engineer
          </p>
          <span className="compact-location">
            <MapPin size={12} aria-hidden="true" /> {profile.location}
          </span>
        </div>
        <h1>
          Peter Cao<span>.</span>
        </h1>
        <p className="compact-intro-description">
          I build thoughtful interfaces
          <br className="hidden sm:block" /> and the systems behind them.
        </p>
        <p className="compact-intro-bio">
          Virginia Tech CS graduate, now pursuing my master&apos;s at George
          Mason. My work spans full-stack development, systems, and practical
          applications of AI.
        </p>
        <div className="compact-intro-links">
          <a
            href="/assets/documents/resume.pdf"
            download
            className="compact-resume-link"
          >
            <Download size={14} aria-hidden="true" /> Download résumé
          </a>
          <SocialLinks />
        </div>
        <div className="compact-current">
          {currentRole && (
            <div>
              <span className="compact-eyebrow">Currently</span>
              <p>
                {currentRole.title}
                <span>{currentRole.company}</span>
              </p>
            </div>
          )}
          {currentDegree && (
            <div>
              <span className="compact-eyebrow">Studying</span>
              <p>
                {currentDegree.title}
                <span>{currentDegree.company}</span>
              </p>
            </div>
          )}
        </div>
        <nav className="compact-index" aria-label="Compact section index">
          <span className="compact-eyebrow">Explore</span>
          {[
            ["01", "Experience", "experience"],
            ["02", "Work", "projects"],
            ["03", "Education", "education"],
            ["04", "Skills", "skills"],
            ["05", "Contact", "contact"],
          ].map(([number, label, id]) => (
            <a key={id} href={`#${id}`}>
              <span>{number}</span>
              {label}
            </a>
          ))}
          <ArrowDown size={13} aria-hidden="true" />
        </nav>
      </header>

      <Section
        id="experience"
        number="01"
        title="Experience"
        note="Where I’ve contributed."
      >
        {selectedWork.map((item) => (
          <ExperienceEntry key={`${item.company}-${item.title}`} item={item} />
        ))}
        {additionalWork.length > 0 && (
          <details className="compact-details compact-collection">
            <summary>
              Research &amp; earlier experience{" "}
              <span>{String(additionalWork.length).padStart(2, "0")}</span>
              <ChevronDown size={14} aria-hidden="true" />
            </summary>
            <div>
              {additionalWork.map((item) => (
                <ExperienceEntry
                  key={`${item.company}-${item.title}`}
                  item={item}
                />
              ))}
            </div>
          </details>
        )}
      </Section>

      <Section
        id="projects"
        number="02"
        title="Selected work"
        note="Ideas turned into software."
      >
        {projects.map((project) => (
          <ProjectEntry key={project.title} project={project} />
        ))}
        <details className="compact-details compact-collection">
          <summary>
            Project archive{" "}
            <span>{String(archivedProjects.length).padStart(2, "0")}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <div className="compact-archive">
            {archivedProjects.map((project) => (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  {project.title}
                  <small>{project.category}</small>
                </span>
                <span className="compact-date">{project.year}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </details>
      </Section>

      <Section
        id="education"
        number="03"
        title="Education"
        note="Always learning."
      >
        {education.map((item) => (
          <article className="compact-entry" key={item.title}>
            <div className="compact-entry-heading">
              <h3>{item.title}</h3>
              <span className="compact-date">
                {item.start} — {item.end}
              </span>
            </div>
            <div className="compact-entry-meta">
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                {item.company}
                <ArrowUpRight size={11} aria-hidden="true" />
              </a>
              <span>{item.location}</span>
            </div>
            <p className="compact-education-description">{item.bullets[0]}</p>
          </article>
        ))}
      </Section>

      <Section id="skills" number="04" title="Toolkit" note="What I work with.">
        <dl className="compact-skills">
          <div>
            <dt>Languages</dt>
            <dd>{skills.languages.join(" · ")}</dd>
          </div>
          <div>
            <dt>Frameworks &amp; libraries</dt>
            <dd>{skills.frameworksAndLibraries.join(" · ")}</dd>
          </div>
          <div>
            <dt>Tools &amp; platforms</dt>
            <dd>{skills.toolsAndPlatforms.join(" · ")}</dd>
          </div>
        </dl>
      </Section>

      <Section
        id="contact"
        number="05"
        title="Let’s talk"
        note="A good place to start."
      >
        <p className="compact-contact-intro">
          Have something in mind?
          <br />
          I&apos;d love to hear about it.
        </p>
        <a href={`mailto:${profile.email}`} className="compact-email">
          {profile.email}
          <ArrowUpRight size={21} strokeWidth={1.4} aria-hidden="true" />
        </a>
        <div className="compact-contact-links">
          <SocialLinks />
        </div>
        <details className="compact-details compact-collection compact-contact-disclosure">
          <summary>
            Or leave a message here <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <ContactForm compact />
        </details>
      </Section>

      <footer className="compact-footer">
        <p>
          © {new Date().getFullYear()} Peter Cao{" "}
          <span>Designed &amp; built with care.</span>
        </p>
        <a href="#home">
          Back to top <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </footer>
    </main>
  );
}
