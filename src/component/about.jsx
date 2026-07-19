import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useInView,
  useAnimationFrame,
} from "framer-motion";
import {
  HiArrowRight,
  HiShieldCheck,
  HiUserGroup,
  HiClock,
  HiStar,
} from "react-icons/hi";
import Corolla from "../assets/corola.png"
import BMW from "../assets/BMW.png"
import KiaSonet from "../assets/KiaSonet.png"
const IMG_A = Corolla;
const IMG_B = BMW;
const IMG_C = KiaSonet;

const stats = [
  { value: 10, suffix: "+", label: "Years On Set", icon: HiClock },
  { value: 50, suffix: "K+", label: "Journeys Shot", icon: HiUserGroup },
  { value: 100, suffix: "+", label: "Cars In The Cast", icon: HiStar },
  { value: 0, suffix: "", label: "Standby", icon: HiShieldCheck, display: "24/7" },
];

const values = ["TRUST", "CRAFT", "SPEED", "CARE", "DETAIL"];

/* -------------------------------------------------------------- */
/* Duotone frame: grayscale image + teal→amber color-grade overlay */
/* -------------------------------------------------------------- */
function GradedFrame({ src, video, className = "", style }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {video ? (
        <video
          src={video}
          poster={src}
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          style={{ filter: "grayscale(0.85) contrast(1.15)", ...style }}
        />
      ) : (
        <img
          src={src}
          alt=""
          className="h-full w-full object-cover"
          style={{ filter: "grayscale(0.85) contrast(1.15)", ...style }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(165deg, rgba(10,40,42,0.85) 0%, rgba(10,10,10,0.5) 45%, rgba(255,140,66,0.35) 100%)",
          mixBlendMode: "color",
        }}
      />
      <div className="absolute inset-0 bg-black/25" />
    </div>
  );
}

function Counter({ target, suffix = "", display, active }) {
  const [value, setValue] = useState(0);
  const startRef = useRef(null);

  useAnimationFrame((t) => {
    if (!active) {
      startRef.current = null;
      return;
    }
    if (startRef.current === null) startRef.current = t;
    const progress = Math.min((t - startRef.current) / 1500, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    setValue(Math.round(target * eased));
  });

  return (
    <h3 className="cf-serif mt-8 text-6xl font-light text-[#f4ecdd] md:text-7xl">
      {display ?? `${value}${suffix}`}
    </h3>
  );
}

const SceneTag = ({ n, title }) => (
  <div className="cf-mono flex items-center gap-3 text-[11px] tracking-[0.35em] text-[#ff8c42]">
    <span className="h-px w-8 bg-[#ff8c42]/60" />
    SCENE {n} — {title}
  </div>
);

const About = ({ videoSrc }) => {
  const containerRef = useRef(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const reelFill = useTransform(pageProgress, [0, 1], ["0%", "100%"]);

  const [scene, setScene] = useState("01");

  /* Hero parallax */
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(heroProgress, [0, 1], [1, 1.25]);
  const heroY = useTransform(heroProgress, [0, 1], ["0%", "20%"]);
  const heroTextY = useTransform(heroProgress, [0, 1], ["0%", "60%"]);
  const heroTextOpacity = useTransform(heroProgress, [0, 0.7], [1, 0]);

  /* Iris / aperture wipe */
  const irisRef = useRef(null);
  const { scrollYProgress: irisProgress } = useScroll({
    target: irisRef,
    offset: ["start start", "end end"],
  });
  const irisRadius = useTransform(irisProgress, [0.15, 0.85], [140, 0]);
  const irisClip = useMotionTemplate`circle(${irisRadius}% at 50% 50%)`;

  /* Philosophy sticky image */
  const philoRef = useRef(null);
  const { scrollYProgress: philoProgress } = useScroll({
    target: philoRef,
    offset: ["start start", "end end"],
  });
  const philoImgScale = useTransform(philoProgress, [0, 1], [1.15, 1]);

  /* Horizontal scroll gallery */
  const galleryRef = useRef(null);
  const { scrollYProgress: galleryProgress } = useScroll({
    target: galleryRef,
    offset: ["start start", "end end"],
  });
  const galleryX = useTransform(galleryProgress, [0, 1], ["4%", "-72%"]);

  const gallery = [
    { src: IMG_A, tag: "00:00:04:12", caption: "Corolla" },
    { src: IMG_B, tag: "00:00:09:07", caption: "BMW" },
    { src: IMG_C, tag: "00:00:14:21", caption: "Kia Sonet" },
    { src: IMG_B, tag: "00:00:19:03", caption: "BMW" },
    { src: IMG_A, tag: "00:00:24:15", caption: "Corolla" },
  ];

  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.4 });

  return (
    <div ref={containerRef} className="cf-sans relative bg-[#040606] text-[#f4ecdd]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,560;1,9..144,500&family=Space+Mono:wght@400;700&family=Inter:wght@400;500&display=swap');

        .cf-serif { font-family: 'Fraunces', serif; }
        .cf-mono { font-family: 'Space Mono', ui-monospace, monospace; }
        .cf-sans { font-family: 'Inter', ui-sans-serif, system-ui; }

        .cf-grain {
          position: fixed;
          inset: 0;
          z-index: 70;
          pointer-events: none;
          opacity: 0.045;
          mix-blend-mode: overlay;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        @keyframes cfBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.15; }
        }
        .cf-rec-dot { animation: cfBlink 1.6s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .cf-rec-dot { animation: none; }
        }
      `}</style>

      <div className="cf-grain" />

      {/* ===== FIXED HUD (whole page) ===== */}
      {/* <div className="pointer-events-none fixed left-5 top-6 z-50 flex items-center gap-2 sm:left-8">
        <span className="cf-rec-dot h-2 w-2 rounded-full bg-red-500" />
        <span className="cf-mono text-[11px] tracking-[0.3em] text-[#f4ecdd]/70">
          REC · EAZY RIDE
        </span>
      </div> */}

      <div className="pointer-events-none fixed bottom-6 left-5 z-50 sm:left-8">
        <span className="cf-mono text-[11px] tracking-[0.3em] text-[#ff8c42]">
          SCENE {scene}
        </span>
      </div>

      {/* filmstrip progress rail */}
      <div className="pointer-events-none fixed right-5 top-1/2 z-50 h-[34vh] w-px -translate-y-1/2 bg-[#f4ecdd]/10 sm:right-8">
        <motion.div
          style={{ height: reelFill }}
          className="absolute top-0 w-px origin-top bg-[#ff8c42]"
        />
      </div>

      {/* ============ SCENE 01 — HERO ============ */}
      <motion.section
        ref={heroRef}
        onViewportEnter={() => setScene("01")}
        viewport={{ amount: 0.5 }}
        className="relative h-screen overflow-hidden"
      >
        <motion.div style={{ scale: heroScale, y: heroY }} className="absolute inset-0">
          <GradedFrame src={IMG_A} video={videoSrc} />
        </motion.div>

        <motion.div
          style={{ y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 sm:px-12"
        >
          <p className="cf-mono text-xs tracking-[0.5em] text-[#ff8c42]">
            EAZY RIDE PRESENTS
          </p>
          <h1 className="cf-serif mt-6 max-w-4xl text-[15vw] font-light italic leading-[0.92] sm:text-7xl md:text-8xl lg:text-[7.5rem]">
            The Long
            <br />
            Drive Home
          </h1>
          <p className="mt-6 max-w-md text-sm text-[#f4ecdd]/60 sm:text-base">
            A story about roads, trust, and the cars that carry both. Scroll
            to roll the reel.
          </p>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 right-6 z-10 sm:right-12"
        >
          <div className="h-10 w-6 rounded-full border border-[#f4ecdd]/30 p-1">
            <div className="h-2 w-full rounded-full bg-[#ff8c42]" />
          </div>
        </motion.div>
      </motion.section>

      {/* ============ IRIS / APERTURE WIPE ============ */}
      <div ref={irisRef} className="relative h-[160vh]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <GradedFrame src={IMG_C} className="opacity-90" />
          <motion.div
            style={{ clipPath: irisClip }}
            className="absolute inset-0 bg-[#040606]"
          />
          <div className="relative z-10 flex h-full items-center justify-center">
            <span className="cf-mono text-[11px] tracking-[0.5em] text-[#f4ecdd]/40">
              DRIVE YOUR JOURNEY WITH EAZY RIDE
            </span>
          </div>
        </div>
      </div>

      {/* ============ SCENE 02 — PHILOSOPHY (sticky) ============ */}
      <motion.section
        ref={philoRef}
        onViewportEnter={() => setScene("02")}
        viewport={{ amount: 0.4 }}
        className="relative"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div style={{ scale: philoImgScale }} className="absolute inset-0">
            <GradedFrame src={IMG_B} />
          </motion.div>
        </div>

        <div className="relative z-10 -mt-[100vh] flex min-h-screen items-center px-6 sm:px-12">
          <div className="max-w-xl">
            {/* <SceneTag n="02" title="PHILOSOPHY" /> */}
            <h2 className="cf-serif mt-8 text-5xl font-light leading-tight sm:text-6xl md:text-7xl">
              We don't hand
              <br />
              over keys.
              <span className="block italic text-[#ff8c42]">
                We hand over trust.
              </span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-[#f4ecdd]/60 sm:text-lg">
              EazyRide is built for people who need the car to simply work —
              spotless, fuelled, on time. No fine print, no waiting rooms.
              Just the door open and the road ahead.
            </p>
          </div>
        </div>

        <div className="relative z-10 flex min-h-[60vh] items-center bg-[#040606] px-6 sm:px-12">
          <div className="max-w-xl">
            <p className="cf-mono text-xs tracking-[0.4em] text-[#ff8c42]">
              OUR PROMISE
            </p>
            <h3 className="cf-serif mt-6 text-4xl font-light italic sm:text-5xl">
              Luxury is the feeling of never having to ask twice.
            </h3>
          </div>
        </div>
      </motion.section>

      {/* ============ SCENE 03 — HORIZONTAL GALLERY ============ */}
      <motion.section
        ref={galleryRef}
        onViewportEnter={() => setScene("03")}
        viewport={{ amount: 0.4 }}
        className="relative h-[320vh] bg-[#040606]"
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="px-6 sm:px-12">
            {/* <SceneTag n="03" title="FRAMES FROM THE ROAD" /> */}
          </div>

          <motion.div style={{ x: galleryX }} className="mt-10 flex gap-6 pl-6 sm:pl-12">
            {gallery.map((frame, i) => (
              <div
                key={i}
                className="relative h-[46vh] w-[70vw] flex-shrink-0 overflow-hidden rounded-sm sm:h-[52vh] sm:w-[38vw]"
              >
                <GradedFrame src={frame.src} style={{ objectPosition: i % 2 ? "right" : "left" }} />
                <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-3">
                  {/* <span className="cf-mono text-[10px] tracking-[0.2em] text-[#f4ecdd]/70">
                    {frame.tag}
                  </span> */}
                  <span className="cf-mono text-[10px] tracking-[0.2em] text-[#ff8c42]">
                    {String(i + 1).padStart(2, "0")}/{gallery.length}
                  </span>
                </div>
                <p className="absolute left-4 top-4 z-10 text-sm text-[#f4ecdd]/80">
                  {frame.caption}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ============ SCENE 04 — STATS ============ */}
      <motion.section
        ref={statsRef}
        onViewportEnter={() => setScene("04")}
        viewport={{ amount: 0.4 }}
        className="relative px-6 py-40 sm:px-12"
      >
        <SceneTag n="04" title="BY THE NUMBERS" />
        <div className="mt-16 grid gap-16 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-[#f4ecdd]/15 pt-8"
              >
                <Icon size={26} className="text-[#ff8c42]" />
                <Counter
                  target={item.value}
                  suffix={item.suffix}
                  display={item.display}
                  active={statsInView}
                />
                <p className="cf-mono mt-3 text-[11px] uppercase tracking-[0.25em] text-[#f4ecdd]/40">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* ============ SCENE 05 — END CREDITS ============ */}
      <motion.section
        onViewportEnter={() => setScene("05")}
        viewport={{ amount: 0.4 }}
        className="relative overflow-hidden px-6 py-48 text-center sm:px-12"
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, rgba(255,140,66,0.25), transparent 70%)" }}
        />

        <p className="cf-mono text-xs tracking-[0.5em] text-[#f4ecdd]/40">
          END OF REEL
        </p>

        <h2 className="cf-serif relative z-10 mx-auto mt-10 max-w-3xl text-6xl font-light leading-[0.95] sm:text-7xl md:text-8xl">
          Beyond
          <span className="block italic text-[#ff8c42]">Transportation</span>
        </h2>

        <div className="relative z-10 mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {values.map((v, i) => (
            <span key={v} className="flex items-center gap-6">
              <span className="cf-mono text-[11px] tracking-[0.3em] text-[#f4ecdd]/50">
                {v}
              </span>
              {i < values.length - 1 && (
                <span className="h-1 w-1 rounded-full bg-[#ff8c42]/60" />
              )}
            </span>
          ))}
        </div>

        <motion.button
          whileHover="hover"
          className="group relative z-10 mt-16 inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#f4ecdd]/25 px-10 py-5"
        >
          <motion.span
            variants={{ hover: { y: "0%" } }}
            initial={{ y: "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 bg-[#f4ecdd]"
          />
          <span className="relative z-10 text-sm tracking-wide transition group-hover:text-[#040606]">
            Discover Our Story
          </span>
          <HiArrowRight className="relative z-10 transition group-hover:translate-x-2 group-hover:text-[#040606]" />
        </motion.button>
      </motion.section>
    </div>
  );
};

export default About;