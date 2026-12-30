"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUp,
  Clock3,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import {
  CornerMarks,
  DashboardLabel,
  DashboardPanel,
} from "@/components/ui/DashboardPrimitives";

const WEB3FORMS_ACCESS_KEY = "be249f55-0454-44a6-b6ab-d35527daa8db";

const contactLinks = [
  {
    label: "Email",
    value: "petercao49@gmail.com",
    href: "mailto:petercao49@gmail.com",
    Icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/petercao03",
    href: "https://www.linkedin.com/in/petercao03",
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/tadiday",
    href: "https://github.com/tadiday",
    Icon: Github,
  },
] as const;

const inputClassName =
  "w-full border border-[var(--border)] bg-[var(--background)] px-3 py-3 font-mono text-sm font-normal text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]";

function ContactIntro() {
  return (
    <div className="section-title-grid relative min-w-0 overflow-hidden px-3 py-5 sm:px-7 sm:py-8">
      <CornerMarks />
      <h2 className="hero-name section-title">CONTACT</h2>
      <p className="mt-5 font-mono text-sm font-bold uppercase tracking-[0.14em] text-[var(--home-accent)]">
        {"// Let's build something great together"}
      </p>
      <p className="mt-5 max-w-[52ch] font-mono text-sm font-medium leading-6 text-[var(--text-secondary)]">
        Have an idea, a project, or just want to say hello? I&apos;d love to
        hear from you.
      </p>
    </div>
  );
}

function ContactDirectory() {
  return (
    <DashboardPanel className="flex flex-col p-4 sm:p-5 lg:flex-1">
      <DashboardLabel className="mb-3 text-xs font-bold">
        Get in touch
      </DashboardLabel>
      <div className="lg:grid lg:flex-1 lg:grid-rows-4">
        {contactLinks.map(({ label, value, href, Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className="group grid grid-cols-[36px_70px_minmax(0,1fr)_20px] items-center gap-3 border-t border-[var(--border-muted)] py-2.5 first:border-t-0"
          >
            <span className="grid h-8 w-8 place-items-center border border-[#4b5055] text-[var(--home-accent)] group-hover:border-[var(--home-accent)]">
              <Icon className="h-4 w-4" strokeWidth={1.5} />
            </span>
            <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
              {label}
            </span>
            <span className="truncate font-mono text-xs text-[var(--text-secondary)]">
              {value}
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--home-accent)]" />
          </a>
        ))}
        <div className="grid grid-cols-[36px_70px_minmax(0,1fr)] items-center gap-3 border-t border-[var(--border-muted)] py-2.5">
          <span className="grid h-8 w-8 place-items-center border border-[#4b5055] text-[var(--home-accent)]">
            <MapPin className="h-4 w-4" strokeWidth={1.5} />
          </span>
          <span className="font-mono text-xs font-bold uppercase text-[var(--text-primary)]">
            Location
          </span>
          <span className="font-mono text-xs leading-5 text-[var(--text-secondary)]">
            Washington, DC
            <br />
            United States
          </span>
        </div>
      </div>
    </DashboardPanel>
  );
}

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const submitForm = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    setSending(true);
    setStatus("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json()) as {
        success: boolean;
        message?: string;
      };
      if (!data.success)
        throw new Error(data.message || "Unable to send message.");
      form.reset();
      setStatus("Message received. I'll be in touch soon.");
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Unable to send message.",
      );
    } finally {
      setSending(false);
    }
  };

  const Container = compact ? "div" : DashboardPanel;

  return (
    <Container className={compact ? "compact-contact" : "h-full p-5 sm:p-7"}>
      {!compact && (
        <DashboardLabel className="mb-7 text-xs font-bold">
          Send a message
        </DashboardLabel>
      )}
      <form onSubmit={submitForm} className="grid gap-5">
        <label className="grid gap-2 font-mono text-xs font-bold uppercase text-[var(--text-secondary)]">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className={inputClassName}
          />
        </label>
        <label className="grid gap-2 font-mono text-xs font-bold uppercase text-[var(--text-secondary)]">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@email.com"
            className={inputClassName}
          />
        </label>
        <label className="grid gap-2 font-mono text-xs font-bold uppercase text-[var(--text-secondary)]">
          Subject
          <select
            name="subject"
            required
            defaultValue=""
            className={inputClassName}
          >
            <option value="" disabled>
              Select a subject
            </option>
            <option>Job opportunity</option>
            <option>Collaboration</option>
            <option>Project feedback</option>
            <option>General inquiry</option>
          </select>
        </label>
        <label className="grid gap-2 font-mono text-xs font-bold uppercase text-[var(--text-secondary)]">
          Message
          <textarea
            name="message"
            required
            rows={compact ? 4 : 7}
            placeholder="Write your message here..."
            className={`${inputClassName} resize-y`}
          />
        </label>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex min-w-[175px] items-center justify-between gap-6 border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 py-3 font-mono text-xs font-bold uppercase text-[var(--on-accent)] transition-colors hover:border-[var(--home-accent)] hover:bg-[var(--accent-fill)] hover:text-[var(--on-accent-fill)] disabled:cursor-wait disabled:opacity-60"
          >
            {sending ? "Transmitting..." : "Send message"}
            <ArrowRight className="h-4 w-4" />
          </button>
          <p
            aria-live="polite"
            className="font-mono text-[12px] text-[var(--home-accent)]"
          >
            {status}
          </p>
        </div>
        <p className="flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
          <Clock3
            className="h-4 w-4 text-[var(--home-accent)]"
            aria-hidden="true"
          />
          I usually reply within 24–48 hours.
        </p>
      </form>
    </Container>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative z-30 overflow-hidden bg-[var(--background)] px-4 pb-8 pt-6 text-[var(--text)] sm:px-6 lg:px-8"
    >
      <motion.div
        className="mx-auto w-full max-w-[1440px]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.06 }}
        transition={{ duration: 0.55 }}
      >
        <div className="grid gap-4 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
          <div className="flex min-w-0 flex-col gap-3">
            <ContactIntro />
            <ContactDirectory />
          </div>
          <ContactForm />
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-strong)] px-2 py-4 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
          <p>Design &amp; build by Peter Cao / 2026</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--home-accent)]"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
