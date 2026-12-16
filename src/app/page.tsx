"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SheMakesMoviesCinema() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ names: "", date: "", venue: "", phone: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);

  return (
    <div className="min-h-screen bg-[#0B0E0C] text-[#F2ECE1] selection:bg-[#C7924E] selection:text-[#0B0E0C]">
      {/* Whisper-Quiet Corner Header */}
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.24em] text-white lg:px-12">
          <a href="#">She Makes Movies</a>
          <div className="flex items-center gap-8">
            <a
              href="https://instagram.com/she_makes_movies"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:block"
            >
              @she_makes_movies
            </a>
            <a href="#note" className="underline underline-offset-4">
              Enquire
            </a>
          </div>
        </div>
      </header>

      {/* Full-Screen Indie Film Opening */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center"
      >
        <motion.div style={{ scale }} className="absolute inset-0">
          <img
            src="/images/shemakesmovies-hero.jpg"
            alt="Wedding couple running across Irish coastal cliffs"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0B0E0C]/45" />
        </motion.div>

        <motion.div style={{ y: textY }} className="relative z-10 max-w-4xl">
          <p className="text-[10px] uppercase tracking-[0.34em] text-[#E6C596]">
            BY DEARBHAILE · BELFAST · ALL IRELAND · EUROPE
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: EASE }}
            className="font-serif mt-6 text-[clamp(3rem,8vw,7.4rem)] leading-[0.95] font-normal"
          >
            Real laughter, wild skies,{" "}
            <span className="italic text-[#E6C596]">unscripted</span> wedding
            films.
          </motion.h1>
        </motion.div>

        <div className="absolute right-6 bottom-8 left-6 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-white/65 lg:right-12 lg:left-12">
          <span>5.0★ GOOGLE · 3.6K+ INSTAGRAM</span>
          <span>SCROLL TO WATCH ↓</span>
        </div>
      </section>

      {/* 3-Act Editorial Storyboard */}
      <section className="py-28 lg:py-40">
        <div className="mx-auto max-w-[1300px] space-y-32 px-6 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#C7924E]">
                ACT I — PRESENCE
              </span>
              <h2 className="font-serif mt-4 text-4xl font-normal leading-[1.1] sm:text-5xl">
                No staging. No barking directions. Just your day as it actually
                unfolds.
              </h2>
              <p className="mt-6 text-sm leading-[1.8] text-[#F2ECE1]/70">
                I blend in like a friend carrying a cinema camera — catching the
                shaky hands before the aisle, your granny&apos;s laugh during
                speeches, and the chaos of the dance floor.
              </p>
            </div>
            <div className="lg:col-span-7">
              <img
                src="/images/shemakesmovies-editorial.jpg"
                alt="Irish wedding celebration cinema still"
                className="aspect-[16/10] w-full object-cover"
              />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#F2ECE1]/45">
                STILL 01 — CANDID DOCUMENTARY COVERAGE
              </p>
            </div>
          </div>

          <div className="grid items-center gap-12 border-t border-white/12 pt-24 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <img
                src="/images/shemakesmovies-hero.jpg"
                alt="Coastal Irish elopement film still"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="lg:col-span-5">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#C7924E]">
                ACT II — SOUND &amp; COLOUR
              </span>
              <h2 className="font-serif mt-4 text-4xl font-normal leading-[1.1] sm:text-5xl">
                Cut for nostalgia, graded like 35mm celluloid.
              </h2>
              <p className="mt-6 text-sm leading-[1.8] text-[#F2ECE1]/70">
                Full vows and speeches recorded cleanly and woven into a
                timeless feature film you will still pull up on your tenth
                anniversary.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Stationery Date Note */}
      <section id="note" className="border-t border-white/12 bg-[#111613] py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C7924E]">
            2026 &amp; 2027 DATES · BELFAST &amp; DESTINATION
          </p>
          <h2 className="font-serif mt-4 text-4xl font-normal sm:text-5xl">
            Tell Dearbhaile about your wedding.
          </h2>

          {sent ? (
            <p className="font-serif mt-10 border-t border-[#C7924E] pt-6 text-2xl italic">
              Got your note, {form.names}. I&apos;ll check {form.date || "your date"} and reply on {form.phone}.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-12 grid gap-8 sm:grid-cols-2"
            >
              <input
                required
                type="text"
                placeholder="Your names"
                value={form.names}
                onChange={(e) => setForm({ ...form, names: e.target.value })}
                className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#C7924E]"
              />
              <input
                required
                type="tel"
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#C7924E]"
              />
              <input
                type="text"
                placeholder="Wedding date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#C7924E]"
              />
              <input
                type="text"
                placeholder="Venue / Country"
                value={form.venue}
                onChange={(e) => setForm({ ...form, venue: e.target.value })}
                className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#C7924E]"
              />
              <button
                type="submit"
                className="w-fit border border-[#C7924E] bg-[#C7924E] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B0E0C] transition hover:bg-transparent hover:text-[#C7924E]"
              >
                Send Enquiry
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-[10px] uppercase tracking-[0.24em] text-white/40">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-12">
          <span>© {new Date().getFullYear()} SHE MAKES MOVIES · BELFAST</span>
          <span>+44 7709 345631 · @SHE_MAKES_MOVIES</span>
        </div>
      </footer>
    </div>
  );
}
