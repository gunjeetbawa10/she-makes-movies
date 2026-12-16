"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Film,
  Heart,
  Phone,
  Play,
  Star,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SheMakesMoviesHome() {
  const [region, setRegion] = useState("Northern Ireland");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ names: "", date: "", venue: "", phone: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  return (
    <div className="min-h-screen bg-[#0E1512] text-[#F6F1E7]">
      {/* Warm Celluloid Header */}
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/10 bg-[#0E1512]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex flex-col">
            <span className="font-serif text-2xl font-medium tracking-tight">
              She Makes Movies
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#D9A760]">
              By Dearbhaile · Belfast &amp; Beyond
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.18em] text-[#F6F1E7]/75 md:flex">
            <a href="#films" className="hover:text-[#D9A760]">
              The Films
            </a>
            <a href="#destinations" className="hover:text-[#D9A760]">
              Destinations
            </a>
            <a href="#book" className="hover:text-[#D9A760]">
              Enquire
            </a>
          </nav>

          <a
            href="#book"
            className="rounded-full bg-[#D9A760] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0E1512] transition hover:bg-[#e8bd7a]"
          >
            Check Date
          </a>
        </div>
      </header>

      {/* Full-Bleed Coastline Film Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-[94vh] items-end overflow-hidden pt-28 pb-16 lg:pb-24"
      >
        <motion.div style={{ scale: heroScale }} className="absolute inset-0">
          <img
            src="/images/shemakesmovies-hero.jpg"
            alt="Wedding couple running along Northern Ireland coastal cliffs on 35mm film"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1512] via-[#0E1512]/40 to-[#0E1512]/30" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-xs backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-[#D9A760] text-[#D9A760]" />
            <span>5.0★ Google Rating · 3.6K+ Instagram · Belfast &amp; Europe</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="font-serif mt-6 max-w-4xl text-5xl leading-[1.02] font-normal sm:text-7xl"
          >
            Wedding films that feel like{" "}
            <span className="italic text-[#D9A760]">actually being there</span>{" "}
            all over again.
          </motion.h1>

          <div className="mt-8 flex flex-col justify-between gap-6 border-t border-white/15 pt-7 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-relaxed text-[#F6F1E7]/85">
              I&apos;m Dearbhaile. No cheesy scripts, no awkward staging — just
              warm, documentary wedding cinema filled with real laughter, wild
              Irish skies, and the voices of everyone you love.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#book"
                className="group inline-flex items-center gap-2 rounded-full bg-[#D9A760] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#0E1512] transition hover:bg-[#e8bd7a]"
              >
                Check 2026–2027 Dates
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://instagram.com/she_makes_movies"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition hover:border-[#D9A760]"
              >
                <Play className="h-4 w-4 text-[#D9A760]" /> @she_makes_movies
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Documentary Storytelling Feature */}
      <section id="films" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-[#D9A760]/25">
                <img
                  src="/images/shemakesmovies-editorial.jpg"
                  alt="Candlelit Irish castle wedding reception film still"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A760]">
                Uncompressed Cinema
              </span>
              <h2 className="font-serif mt-3 text-4xl font-normal sm:text-5xl">
                Candid, nostalgic, and never in the way.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F6F1E7]/75">
                I work seamlessly alongside your photographer like an extra
                friend with a cinema camera — capturing your vows, the roaring
                speeches, and the wild dance floor without pulling you away from
                your own party.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#15201B] p-5">
                  <Film className="h-5 w-5 text-[#D9A760]" />
                  <h3 className="font-serif mt-3 text-xl">Feature + Teaser</h3>
                  <p className="mt-1 text-xs text-[#F6F1E7]/70">
                    Full ceremony &amp; speeches audio woven into a timeless
                    4K film + fast social reel.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#15201B] p-5">
                  <Heart className="h-5 w-5 text-[#D9A760]" />
                  <h3 className="font-serif mt-3 text-xl">Zero Awkwardness</h3>
                  <p className="mt-1 text-xs text-[#F6F1E7]/70">
                    100% documentary-led so camera-shy couples actually forget
                    the lens is rolling.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Selector & Booking */}
      <section
        id="destinations"
        className="border-t border-white/10 bg-[#141E19] py-24"
      >
        <div id="book" className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="rounded-[2.25rem] border border-[#D9A760]/25 bg-[#0E1512] p-8 sm:p-12">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#D9A760]">
                <Calendar className="h-3.5 w-3.5" /> Belfast · All Ireland · Europe
              </span>
              <h2 className="font-serif mt-3 text-4xl font-normal sm:text-5xl">
                Tell Dearbhaile about your day.
              </h2>

              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {["Northern Ireland", "Republic of Ireland", "UK / Europe Destination"].map(
                  (r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRegion(r)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                        region === r
                          ? "bg-[#D9A760] text-[#0E1512]"
                          : "border border-white/15 text-[#F6F1E7]/70 hover:border-[#D9A760]"
                      }`}
                    >
                      {r}
                    </button>
                  )
                )}
              </div>
            </div>

            {sent ? (
              <div className="mt-8 rounded-2xl border border-[#D9A760]/35 bg-[#15201B] p-8 text-center">
                <Check className="mx-auto h-9 w-9 text-[#D9A760]" />
                <h3 className="font-serif mt-4 text-3xl">
                  Can&apos;t wait to hear more, {form.names}!
                </h3>
                <p className="mt-2 text-sm text-[#F6F1E7]/75">
                  Dearbhaile will check {form.date || "your date"} ({region})
                  and reply on {form.phone}.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-8 grid gap-5 sm:grid-cols-2"
              >
                <input
                  required
                  type="text"
                  placeholder="Couple names"
                  value={form.names}
                  onChange={(e) => setForm({ ...form, names: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#15201B] px-4 py-3.5 text-sm text-[#F6F1E7] outline-none focus:border-[#D9A760]"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#15201B] px-4 py-3.5 text-sm text-[#F6F1E7] outline-none focus:border-[#D9A760]"
                />
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#15201B] px-4 py-3.5 text-sm text-[#F6F1E7] outline-none focus:border-[#D9A760]"
                />
                <input
                  type="text"
                  placeholder="Venue / Location"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#15201B] px-4 py-3.5 text-sm text-[#F6F1E7] outline-none focus:border-[#D9A760]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#D9A760] py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0E1512] transition hover:bg-[#e8bd7a] sm:col-span-2"
                >
                  Check Availability ({region})
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-xs text-[#F6F1E7]/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} She Makes Movies · Belfast, Northern Ireland</p>
          <p className="flex items-center gap-5">
            <a href="tel:+447709345631" className="inline-flex items-center gap-1 hover:text-[#D9A760]">
              <Phone className="h-3.5 w-3.5" /> +44 7709 345631
            </a>
            <span>@she_makes_movies</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
