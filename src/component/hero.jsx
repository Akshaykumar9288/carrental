import React from "react";
import Hero2 from "../assets/Hero3.mp4";
/**
 * Apple-style Hero — plain autoplay background video
 *
 * Install: no extra packages needed (GSAP/ScrollTrigger removed —
 * this version has no scroll-driven behavior at all).
 *
 * Put your video in PUBLIC (not src/assets — importing from src/
 * makes Vite watch the file and reload the dev server on any touch):
 *   public/hero.mp4
 */

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-black">
      <video
        className="hero-video absolute inset-0 h-screen w-full object-cover"
        src={Hero2}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      <div className="hero-overlay absolute inset-0 z-10 bg-black/30" />
      <div className="absolute inset-0 z-20 bg-gradient-to-b from-transparent via-black/30 to-black" />

      {/* <div className="hero-content relative z-30 flex h-screen flex-col items-center justify-center px-6 text-center text-white">
        <p className="tracking-[10px] uppercase text-white/60">
          EazyRide Luxury Experience
        </p>

        <h1 className="mt-8 text-6xl md:text-[120px] font-thin uppercase">
          Move
          <span className="block font-bold">Without Limits</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-white/70">
          A premium chauffeur experience designed around elegance,
          comfort and performance.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          <button className="rounded-full bg-white px-10 py-4 font-semibold text-black transition hover:scale-105">
            Start Journey
          </button>

          <button className="rounded-full border border-white/30 px-10 py-4 backdrop-blur-xl transition hover:bg-white/10">
            Explore Fleet
          </button>
        </div>
      </div> */}

      <div className="absolute bottom-10 left-1/2 z-40 -translate-x-1/2 text-center text-white/70 animate-bounce">
        <div className="mx-auto h-12 w-[2px] bg-white" />
        <p className="mt-4 tracking-[8px] text-xs">SCROLL</p>
      </div>
    </section>
  );
}