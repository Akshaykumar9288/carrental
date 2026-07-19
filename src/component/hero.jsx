import React from "react";
import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Apple-style Hero
 *
 * Install:
 * npm install gsap
 *
 * Put your video at:
 * src/assets/Hero.mp4
 */

import HeroVideo from "../assets/Hero2.mp4";

// How many pixels of scroll = 1 second of video.
// Higher = longer, slower scroll-scrub. Tune to taste.
const PIXELS_PER_SECOND = 150;

// Hard ceiling on total pinned scroll distance (px), regardless of
// video length. Without this, a 30-60s video creates a spacer many
// thousands of px tall and the section feels like it scrolls forever.
const MAX_SCROLL_DISTANCE = 2200;

// Floor so very short videos still get a usable scrub range.
const MIN_SCROLL_DISTANCE = 800;

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    // Guards against React StrictMode double-invoking this effect in dev,
    // which was creating two overlapping timelines/ScrollTriggers and
    // causing the "reloading for a minute" jank.
    let cancelled = false;
    let tl = null;
    let st = null;

    // Fixes Chrome's known bug where some MP4s report duration = Infinity
    // until you seek near the end at least once.
    function getRealDuration(vid) {
      return new Promise((resolve) => {
        if (Number.isFinite(vid.duration) && vid.duration > 0) {
          resolve(vid.duration);
          return;
        }
        const onDurationChange = () => {
          if (Number.isFinite(vid.duration) && vid.duration > 0) {
            vid.removeEventListener("durationchange", onDurationChange);
            vid.currentTime = 0;
            resolve(vid.duration);
          }
        };
        vid.addEventListener("durationchange", onDurationChange);
        // Nudging currentTime forces the browser to resolve real duration
        vid.currentTime = 1e9;
      });
    }

    async function init() {
      video.pause();

      const duration = await getRealDuration(video);
      if (cancelled) return;

      video.currentTime = 0;

      // A plain object we tween instead of tweening video.currentTime
      // directly. gsap's scrub interpolation + rounding here means far
      // fewer seek() calls, which is what was causing the stutter.
      const scrubTarget = { t: 0 };

      tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          // Scroll distance depends on video length, but clamped so it
          // never turns into an endless-feeling scroll on longer clips
          end:
            "+=" +
            Math.min(
              Math.max(duration * PIXELS_PER_SECOND, MIN_SCROLL_DISTANCE),
              MAX_SCROLL_DISTANCE
            ),
          scrub: 0.5, // small smoothing lag instead of `true` (hard-locked)
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        scrubTarget,
        {
          t: duration,
          ease: "none",
          onUpdate: () => {
            // Round to reduce redundant seeks (big smoothness win)
            const next = Math.round(scrubTarget.t * 20) / 20;
            if (Math.abs(video.currentTime - next) > 0.02) {
              video.currentTime = next;
            }
          },
        },
        0
      );

      tl.to(
        ".hero-content",
        { y: -220, opacity: 0, scale: 0.9, ease: "power2.out" },
        0
      );

      tl.to(".hero-video", { scale: 1.2, ease: "none" }, 0);
      tl.to(".hero-overlay", { opacity: 0.75 }, 0);

      st = tl.scrollTrigger;
    }

    if (video.readyState >= 1) {
      init();
    } else {
      video.addEventListener("loadedmetadata", init, { once: true });
    }

    return () => {
      cancelled = true;
      video.removeEventListener("loadedmetadata", init);
      if (st) st.kill();
      if (tl) tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-black"
    >
      <video
        ref={videoRef}
        className="hero-video absolute inset-0 h-screen w-full object-cover"
        muted
        playsInline
        preload="auto"
      >
        <source src={HeroVideo} type="video/mp4" />
      </video>

      <div className="hero-overlay absolute inset-0 bg-black/30 z-10" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black z-20" />

      <div className="hero-content relative z-30 flex h-screen flex-col items-center justify-center px-6 text-center text-white">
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
      </div>

      <div className="absolute bottom-10 left-1/2 z-40 -translate-x-1/2 text-center text-white/70 animate-bounce">
        <div className="mx-auto h-12 w-[2px] bg-white" />
        <p className="mt-4 tracking-[8px] text-xs">SCROLL</p>
      </div>
    </section>
  );
}