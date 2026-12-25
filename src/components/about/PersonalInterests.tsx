"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Compass, Gamepad2, Music2, Plane } from "lucide-react";
import { DashboardPanel } from "@/components/ui/DashboardPrimitives";

const destinations = [
  { name: "New York City", status: "Recent trip", short: "NYC", image: "/assets/about/nyc.webp" },
  { name: "Los Angeles", status: "Recent trip", short: "LA", image: "/assets/about/la.webp" },
  { name: "San Francisco", status: "Recent trip", short: "SF", image: "/assets/about/sf.webp" },
  { name: "Chicago", status: "On my wishlist", short: "CHI", image: "/assets/about/chicago.webp" },
  { name: "Iceland", status: "On my wishlist", short: "IS", image: "/assets/about/iceland.webp" },
] as const;

const games = [
  { title: "League of Legends", category: "MOBA", number: "01" },
  { title: "Lethal Company", category: "Co-op horror", number: "02" },
  { title: "Pokémon White 2", category: "Role-playing", number: "03" },
] as const;

const books = [
  { title: "The Creative Act", author: "Rick Rubin", status: "Reading", color: "cream" },
  { title: "Piranesi", author: "Susanna Clarke", status: "Finished", color: "brown" },
  { title: "Spy the Lie", author: "Don Tennant, Michael Floyd & Susan Carnicero", status: "Finished", color: "tan" },
  { title: "Brave New World", author: "Aldous Huxley", status: "Finished", color: "brown" },
  { title: "Dracula", author: "Bram Stoker", status: "On my shelf", color: "cream" },
] as const;

const controlClass = "grid h-10 w-10 place-items-center border border-[var(--border-strong)] text-[var(--text-primary)] transition-colors hover:bg-[var(--hover-surface)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

function TravelGallery() {
  const [index, setIndex] = useState(0);
  const active = destinations[index];
  const move = (offset: number) => setIndex((current) => (current + offset + destinations.length) % destinations.length);

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)_minmax(0,1fr)]">
      <DashboardPanel className="flex flex-col p-5 sm:p-6">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">{"// A little further afield"}</p>
        <h4 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[var(--text-primary)]">I love traveling</h4>
        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">A few places I&apos;ve explored and a couple still on my list.</p>
        <div className="mt-5 grid grid-cols-3 gap-2" aria-label="Choose a destination">
          {destinations.map((place, placeIndex) => (
            <button key={place.name} type="button" onClick={() => setIndex(placeIndex)} aria-pressed={placeIndex === index} aria-label={`Show ${place.name}`} style={{ backgroundImage: `linear-gradient(rgba(20, 12, 8, .45), rgba(20, 12, 8, .65)), url("${place.image}")` }} className={`min-h-16 border-2 bg-cover bg-center px-2 py-2 font-mono text-xs font-bold text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${placeIndex === index ? "border-[var(--accent)]" : "border-transparent hover:border-[var(--border-strong)]"}`}>
              {place.short}
            </button>
          ))}
        </div>
      </DashboardPanel>
      <div className="travel-art relative flex min-h-[270px] flex-col justify-end overflow-hidden border border-[var(--border-strong)] p-6 text-white" style={{ backgroundImage: `url("${active.image}")` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
        <div className="relative" aria-live="polite" aria-atomic="true">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/90">{active.status}</p>
          <h4 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">{active.name}</h4>
          <p className="mt-2 font-mono text-[10px] text-white/80">Travel illustration</p>
        </div>
        <div className="relative mt-5 flex flex-row-reverse items-center justify-between gap-3 min-[1100px]:flex-row">
          <span className="font-mono text-xs text-white/90">{String(index + 1).padStart(2, "0")} / {String(destinations.length).padStart(2, "0")}</span>
          <div className="flex gap-2">
            <button type="button" onClick={() => move(-1)} aria-label="Previous destination" className="grid h-10 w-10 place-items-center border border-white/70 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><ArrowLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next destination" className="grid h-10 w-10 place-items-center border border-white/70 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
      <DashboardPanel className="p-5 sm:p-6">
        <h4 className="flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wide text-[var(--accent)]"><Compass className="h-5 w-5" aria-hidden="true" /> Travel wishlist</h4>
        <div className="mt-5 grid gap-2">
          {destinations.slice(3).map((place, placeIndex) => (
            <button key={place.name} type="button" onClick={() => setIndex(placeIndex + 3)} aria-pressed={index === placeIndex + 3} className={`flex min-h-12 items-center gap-3 border-b border-[var(--border-muted)] px-2 text-left font-mono text-sm font-bold text-[var(--text-primary)] hover:bg-[var(--hover-surface)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${index === placeIndex + 3 ? "bg-[var(--hover-surface)]" : ""}`}>
              <span className="text-xs text-[var(--accent)]">0{placeIndex + 1}</span><span className="flex-1">{place.name}</span><ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-3 border-t border-[var(--border-muted)] pt-4 font-mono text-xs text-[var(--text-secondary)]"><Plane className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" /> More places to discover</div>
      </DashboardPanel>
    </div>
  );
}

function GamesCarousel() {
  const [index, setIndex] = useState(0);
  const game = games[index];
  const move = (offset: number) => setIndex((current) => (current + offset + games.length) % games.length);
  return (
    <DashboardPanel className="flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4"><h4 className="font-serif text-3xl font-bold tracking-tight text-[var(--text-primary)]">What I play</h4><Gamepad2 className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" /></div>
      <div className="game-art relative mt-4 flex min-h-[200px] flex-1 flex-col justify-between overflow-hidden border border-[var(--border-strong)] p-5" aria-live="polite" aria-atomic="true">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">{"// Player select"}</span>
        <div><span className="font-mono text-xs text-white">{game.number} / 03</span><h5 className="mt-2 font-serif text-3xl font-bold text-white">{game.title}</h5><p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-white">{game.category}</p></div>
      </div>
      <div className="mt-4 flex items-center justify-between"><span className="font-mono text-xs text-[var(--text-secondary)]">A few favorites · Original illustration</span><div className="flex gap-2"><button type="button" onClick={() => move(-1)} className={controlClass} aria-label="Previous game"><ArrowLeft className="h-4 w-4" /></button><button type="button" onClick={() => move(1)} className={controlClass} aria-label="Next game"><ArrowRight className="h-4 w-4" /></button></div></div>
    </DashboardPanel>
  );
}

function Bookshelf() {
  return (
    <DashboardPanel className="h-full p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4"><h4 className="font-serif text-3xl font-bold tracking-tight text-[var(--text-primary)]">My bookshelf</h4><BookOpen className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" /></div>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">What I&apos;m reading and books I&apos;ve finished.</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {books.map((book) => (
          <article key={book.title} className="min-w-0">
            <div className={`book-cover book-cover-${book.color} flex min-h-[160px] flex-col justify-between border border-[var(--border-strong)] p-3 shadow-md`}>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">{book.author}</span>
              <h5 className="font-serif text-xl font-bold leading-tight">{book.title}</h5>
              <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
            </div>
            <p className="mt-2 font-mono text-xs font-bold uppercase text-[var(--accent)]">{book.status}</p>
          </article>
        ))}
      </div>
    </DashboardPanel>
  );
}

export default function PersonalInterests() {
  return (
    <section aria-labelledby="beyond-code-title" className="space-y-5 pt-4">
      <div className="flex items-center gap-5"><h2 id="beyond-code-title" className="shrink-0 font-mono text-sm font-bold uppercase tracking-[0.12em] text-[var(--accent)]">{"// Beyond the code"}</h2><div className="h-px flex-1 bg-[var(--border-strong)]" /></div>
      <TravelGallery />
      <div className="grid items-stretch gap-5 lg:grid-cols-2"><GamesCarousel /><Bookshelf /></div>
      <p className="flex flex-wrap items-center gap-2 font-mono text-xs leading-5 text-[var(--text-secondary)]"><Music2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> Recent concerts: Pitbull · Bruno Mars · Don Toliver · Charlie Puth</p>
    </section>
  );
}
