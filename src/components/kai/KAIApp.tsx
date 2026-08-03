import { useEffect, useMemo, useRef, useState } from "react";
import {
  Rocket,
  Github,
  FileText,
  Sparkles,
  Cpu,
  Satellite,
  Telescope,
  Brain,
  Code2,
  Palette,
  Wrench,
  Layers,
  MessageCircle,
  Instagram,
  ArrowRight,
  ArrowUpRight,
  Terminal,
  Zap,
  Orbit,
  Radar,
  Signal,
  ChevronRight,
  Command,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

/* ---------------- Boot Sequence ---------------- */

const BOOT_LINES = [
  "KAI :: bootloader v2.4.1 — cold start",
  "› mounting neural cortex .................... [ok]",
  "› calibrating quantum uplink ................ [ok]",
  "› loading AI core (kai.core@1.2.0) ........... [ok]",
  "› syncing telemetry from ground station ..... [ok]",
  "› connecting portfolio modules .............. [ok]",
  "› mission control ready. welcome, operator.",
];

function BootSequence({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState<number>(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (shown >= BOOT_LINES.length) {
      const t = setTimeout(onDone, 650);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((s) => s + 1), 320);
    return () => clearTimeout(t);
  }, [shown, onDone]);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => Math.min(100, p + Math.random() * 12));
    }, 180);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505] text-foreground">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-aurora animate-aurora opacity-70" />
      <div className="relative w-full max-w-xl px-6 font-mono text-sm">
        <div className="mb-6 flex items-center gap-3">
          <KaiMark className="h-8 w-8" />
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              Booting
            </div>
            <div className="font-display text-lg font-semibold">
              Kashika Access Interface
            </div>
          </div>
        </div>
        <div className="glass rounded-xl p-4">
          {BOOT_LINES.slice(0, shown).map((l, i) => (
            <div
              key={i}
              className="animate-in fade-in slide-in-from-left-2 duration-300 text-muted-foreground"
            >
              <span className="text-[color:var(--electric)]">$</span> {l}
            </div>
          ))}
          {shown < BOOT_LINES.length && (
            <div className="text-[color:var(--cyan-glow)]">
              <span className="animate-boot-blink">▍</span>
            </div>
          )}
          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full bg-gradient-to-r from-[color:var(--electric)] via-[color:var(--cyan-glow)] to-[color:var(--violet-glow)]"
              style={{ width: `${progress}%`, transition: "width 200ms" }}
            />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
          <span>node: earth-01</span>
          <span>uplink: stable</span>
          <span className="animate-boot-blink">● live</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- KAI Logo Mark (wordmark) ---------------- */

function KaiMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="kai-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="oklch(0.82 0.16 205)" />
          <stop offset="0.5" stopColor="oklch(0.72 0.2 245)" />
          <stop offset="1" stopColor="oklch(0.68 0.22 300)" />
        </linearGradient>
      </defs>
      {/* hex-cut aperture frame */}
      <path
        d="M36 3.5 63.5 19v34L36 68.5 8.5 53V19z"
        stroke="url(#kai-g)"
        strokeWidth="1.6"
        opacity="0.55"
      />
      <path
        d="M36 10 57.5 22.2v27.6L36 62 14.5 49.8V22.2z"
        stroke="url(#kai-g)"
        strokeWidth="0.8"
        opacity="0.22"
      />
      {/* K A I built from strokes */}
      <g
        stroke="url(#kai-g)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* K */}
        <path d="M22 26v20" />
        <path d="M32 26 22.5 36 32 46" />
        {/* A */}
        <path d="M37 46 43 26l6 20" />
        <path d="M39.5 39.5h7" />
        {/* I */}
        <path d="M55 26v20" />
      </g>
    </svg>

  );
}

/* ---------------- Background layers ---------------- */

function StarField() {
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }).map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 1.6 + 0.3,
        d: Math.random() * 4,
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.s}px`,
            height: `${s.s}px`,
            animationDelay: `${s.d}s`,
            opacity: 0.7,
          }}
        />
      ))}
    </div>
  );
}

function Particles() {
  const parts = useMemo(
    () =>
      Array.from({ length: 14 }).map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1.5,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 8,
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {parts.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[color:var(--cyan-glow)]/50 blur-[1px] animate-float-slow"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

function ShootingStars() {
  const stars = useMemo(
    () =>
      Array.from({ length: 4 }).map((_, i) => ({
        top: 5 + Math.random() * 45,
        left: 55 + Math.random() * 40,
        delay: i * 5 + Math.random() * 3,
        len: 90 + Math.random() * 70,
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute h-px animate-shooting-star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.len}px`,
            animationDelay: `${s.delay}s`,
            background:
              "linear-gradient(90deg, transparent, oklch(0.93 0.03 280 / 0.9), transparent)",
            filter: "drop-shadow(0 0 6px oklch(0.85 0.11 208 / 0.8))",
          }}
        />
      ))}
    </div>
  );
}

const CONSTELLATIONS = [
  [
    [8, 22],
    [14, 31],
    [21, 26],
    [27, 38],
    [19, 44],
  ],
  [
    [74, 14],
    [82, 21],
    [88, 15],
    [92, 27],
  ],
  [
    [63, 74],
    [70, 82],
    [79, 77],
    [86, 88],
  ],
];

function Constellations() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="constline" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.85 0.11 208)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="oklch(0.82 0.09 295)" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {CONSTELLATIONS.map((group, gi) => (
        <g key={gi} className="animate-drift" style={{ animationDelay: `${gi * 3}s` }}>
          <polyline
            points={group.map(([x, y]) => `${x},${y}`).join(" ")}
            fill="none"
            stroke="url(#constline)"
            strokeWidth="0.12"
            vectorEffect="non-scaling-stroke"
          />
          {group.map(([x, y], pi) => (
            <circle
              key={pi}
              cx={x}
              cy={y}
              r="0.32"
              fill="oklch(0.95 0.02 280)"
              className="animate-twinkle"
              style={{ animationDelay: `${(gi + pi) * 0.6}s` }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

function LightRays() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {[12, 30, 68, 86].map((left, i) => (
        <span
          key={left}
          className="absolute -top-1/3 h-[160%] animate-ray"
          style={{
            left: `${left}%`,
            width: `${70 + i * 26}px`,
            animationDelay: `${i * 2.5}s`,
            background:
              i % 2
                ? "linear-gradient(180deg, oklch(0.82 0.09 295 / 0.16), transparent 70%)"
                : "linear-gradient(180deg, oklch(0.85 0.11 208 / 0.14), transparent 70%)",
            filter: "blur(26px)",
          }}
        />
      ))}
    </div>
  );
}

function ParallaxAurora() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        ref={ref}
        className="absolute inset-[-10%] bg-aurora animate-aurora opacity-70 transition-transform duration-500"
      />
      <div className="absolute inset-[-20%] bg-nebula opacity-60 animate-drift" />
      <div className="absolute inset-0 bg-grid opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#070917]" />
    </div>
  );
}

/* ---------------- Nav ---------------- */

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "mission", label: "Mission" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "timeline", label: "Timeline" },
  { id: "stack", label: "Stack" },
  { id: "principles", label: "Principles" },
  { id: "contact", label: "Contact" },
];


function TopNav({ onCmd }: { onCmd: () => void }) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed top-4 left-1/2 z-50 -translate-x-1/2 px-4">
      <nav className="glass-strong flex items-center gap-1 rounded-full px-2 py-1.5 shadow-[0_10px_40px_-10px_oklch(0.72_0.2_245/0.4)]">
        <a
          href="#home"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold"
        >
          <KaiMark className="h-5 w-5" />
          <span className="font-display tracking-wide">KAI</span>
        </a>
        <div className="mx-1 hidden h-5 w-px bg-white/10 md:block" />
        <div className="hidden items-center gap-0.5 md:flex">
          {NAV.slice(1).map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                active === n.id
                  ? "bg-white/10 text-white"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              {n.label}
            </a>
          ))}
        </div>
        <button
          onClick={onCmd}
          className="ml-1 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-muted-foreground hover:text-white transition"
          aria-label="Open command palette"
        >
          <Command className="h-3 w-3" /> K
        </button>
      </nav>
    </header>
  );
}

/* ---------------- Hero (3-column) ---------------- */

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-dvh items-center overflow-hidden pt-24"
    >
      <ParallaxAurora />
      <LightRays />
      <Constellations />
      <StarField />
      <Particles />
      <ShootingStars />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 pb-16 lg:grid-cols-[1.02fr_0.82fr_1.06fr] lg:items-center">
        <HeroLeft />
        <KaiCore />
        <div id="chat" className="scroll-mt-24 lg:-mt-6">
          <ChatKAI />
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-hand text-base text-white/50">
        scroll ↓ there&apos;s more down here
      </div>
    </section>
  );
}

function HeroLeft() {
  const interests = [
    "Artificial Intelligence",
    "Astronomy",
    "Aerospace",
    "Automation",
    "Creative Coding",
    "Engineering",
  ];
  return (
    <div>
      <div className="mb-5 inline-flex items-center gap-2 rounded-full glass px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        System online · all systems operational
      </div>
      <h1 className="font-display text-6xl font-bold leading-[0.9] tracking-tight sm:text-7xl">
        <span className="text-gradient animate-gradient-move">KAI</span>
      </h1>
      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
        Kashika Access Interface
      </p>
      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          username
        </span>
        <span className="font-mono text-xs text-[color:var(--cyan-glow)]">
          kash.ikaxoxo
        </span>
      </div>


      <div className="mt-6 space-y-1">
        <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
          Hi, I&apos;m Kashika.
        </p>
        <p className="text-sm text-muted-foreground">
          Class 12 Student · AI Enthusiast · Full Stack Developer
        </p>
      </div>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
        I build intelligent software, AI systems, and automation — with a soft
        spot for astronomy, aerospace, and creative engineering.
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {interests.map((i) => (
          <span
            key={i}
            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/85 transition-colors hover:border-[color:var(--electric)]/50 hover:text-white"
          >
            {i}
          </span>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <a
          href="#chat"
          className="btn-aurora group relative inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium text-white hover:[&]:-translate-y-0.5"
        >
          <span className="sheen group-hover:sheen-run" />
          <MessageCircle className="h-4 w-4" />
          Chat with KAI
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href="#projects"
          className="btn-soft group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-light text-white/90 hover:[&]:-translate-y-0.5 hover:text-white"
        >
          <Sparkles className="h-4 w-4 text-[color:var(--cyan-glow)] transition-transform group-hover:rotate-12" />
          Explore projects
        </a>
        <a
          href="https://github.com/404XKS"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-soft inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-light text-white/70 hover:[&]:-translate-y-0.5 hover:text-white"
        >
          <Github className="h-4 w-4" /> GitHub
        </a>
        <button
          onClick={() => toast("Resume module — still in orbit ✧")}
          className="btn-soft inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-light text-white/70 hover:[&]:-translate-y-0.5 hover:text-white"
        >
          <FileText className="h-4 w-4" /> Resume
        </button>
      </div>
    </div>
  );
}

/* ---------------- KAI Core (centerpiece) ---------------- */

function KaiCore() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[color:var(--electric)]/25 via-transparent to-[color:var(--violet-glow)]/25 blur-3xl" />
      <div className="absolute inset-1 rounded-full border border-white/10 animate-rotate-slow" />
      <div
        className="absolute inset-8 rounded-full border border-white/15 animate-rotate-slow"
        style={{ animationDirection: "reverse", animationDuration: "30s" }}
      />
      <div
        className="absolute inset-14 rounded-full border border-dashed border-white/15 animate-rotate-slow"
        style={{ animationDuration: "55s" }}
      />

      {[0, 60, 120, 180, 240, 300].map((a, i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--cyan-glow)]"
          style={{
            transform: `rotate(${a}deg) translate(165px) rotate(-${a}deg)`,
            boxShadow: "0 0 16px oklch(0.82 0.16 205 / 0.9)",
            animation: `twinkle 3s ease-in-out ${i * 0.4}s infinite`,
          }}
        />
      ))}

      <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[color:var(--electric)]/25 via-[#0a0a14]/90 to-[color:var(--violet-glow)]/25 shadow-[0_0_80px_oklch(0.72_0.2_245/0.5)] backdrop-blur-xl">
        <span className="absolute inset-0 rounded-full ring-1 ring-white/10 animate-pulse-glow" />
        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          <span className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[color:var(--cyan-glow)]/70 to-transparent animate-scan" />
        </span>
        <div className="relative text-center">
          <svg viewBox="0 0 140 48" className="h-12 w-36" aria-hidden="true">
            <defs>
              <linearGradient id="core-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.5" stopColor="oklch(0.82 0.16 205)" />
                <stop offset="1" stopColor="oklch(0.7 0.22 300)" />
              </linearGradient>
            </defs>
            <text
              x="70"
              y="37"
              textAnchor="middle"
              fontFamily="Space Grotesk, Inter, sans-serif"
              fontWeight="800"
              fontSize="40"
              letterSpacing="2"
              fill="url(#core-g)"
            >
              KAI
            </text>
          </svg>


          <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.4em] text-white/50">
            core · v1.0
          </div>
        </div>
      </div>

      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full glass px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        neural core :: online
      </div>
    </div>
  );
}

/* ---------------- Chat with KAI ---------------- */

type ChatMsg = { id: string; role: "user" | "kai"; text: string; time: number };

const KAI_GREETING: ChatMsg = {
  id: "greet",
  role: "kai",
  text: "Hi, I'm **KAI** ✧ Kashika built me to be her interface to the world. I know her projects, her late-night ideas, and roughly how much coffee went into each one. What would you like to know?",
  time: Date.now(),
};

const SUGGESTED_PROMPTS = [
  "What has she been building?",
  "What's she into lately?",
  "Tell me something about her",
  "Why does KAI exist?",
  "Where's she headed next?",
];

// Swap this for a real API call (OpenAI / Gemini / Lovable AI Gateway) later.
async function generateKaiReply(input: string): Promise<string> {
  const q = input.toLowerCase();
  await new Promise((r) => setTimeout(r, 700 + Math.random() * 700));
  if (q.includes("project") || q.includes("building") || q.includes("built"))
    return "Oh, plenty ✧ **AstroScope** for stargazing, **Focusly** for the days focus refuses to show up, **Atlas** for messy creative ideas, **Gravity Sandbox** because orbits are beautiful, and **me** — KAI. Scroll down to Projects and I'll open any of them for you.";
  if (q.includes("stack") || q.includes("tech"))
    return "She's happiest in **React, TypeScript and Tailwind**, with **TanStack Start** holding it together. Backend is Node + SQLite + edge functions, and the AI side is LLM APIs, embeddings and a lot of prompt tinkering. Figma for daydreaming first.";
  if (q.includes("learn") || q.includes("into lately") || q.includes("lately"))
    return "Right now: deep learning fundamentals, systems design, and orbital mechanics — usually in that order, usually past midnight. She also reads about design systems for fun, which I find endearing.";
  if ((q.includes("why") || q.includes("exist") || q.includes("build")) && q.includes("kai"))
    return "Because a résumé felt too flat for someone who thinks in systems. She wanted a place that behaves like a **product** — something you can talk to, boot up, and wander through. So she made me.";
  if (q.includes("next") || q.includes("future") || q.includes("goal") || q.includes("headed"))
    return "Open-source AI contributions, writing about space and software, and prototyping tools a student in 2030 might actually reach for. Ambitious? A little. She's fine with that.";
  if (q.includes("skill") || q.includes("good at"))
    return "Frontend engineering, AI integration, TypeScript, and the rare talent of turning a vague 2am idea into something that ships.";
  if (q.includes("something about her") || q.includes("about her") || q.includes("who"))
    return "She's a Class 12 student who names her projects after stars and keeps a notebook of ideas she hasn't built yet. Curious, stubborn in the useful way, and quietly precise about details.";
  if (q.includes("contact") || q.includes("reach") || q.includes("email"))
    return "Easiest ways to find her: **GitHub** → 404XKS · **Discord** → poizonivy0441 · **Instagram** → kash.ikaxoxo. She replies, eventually ✧";
  if (q.match(/^(hi|hey|hello|yo)/))
    return "Hey there ✧ Lovely of you to stop by. Ask me anything about Kashika — I'll point you to the right corner of this place.";
  return "Ooh, that's a new one — my memory's still growing. For now I'm best at **her projects**, **the tech stack**, **what she's learning**, or **what's coming next**.";
}

function ChatKAI() {
  const [messages, setMessages] = useState<ChatMsg[]>([KAI_GREETING]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = async (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    const user: ChatMsg = { id: `u-${Date.now()}`, role: "user", text: t, time: Date.now() };
    setMessages((m) => [...m, user]);
    setInput("");
    setTyping(true);
    const reply = await generateKaiReply(t);
    setTyping(false);
    setMessages((m) => [
      ...m,
      { id: `k-${Date.now()}`, role: "kai", text: reply, time: Date.now() },
    ]);
  };

  return (
    <div className="glass-strong relative flex h-[560px] flex-col overflow-hidden rounded-3xl p-4 shadow-[0_30px_80px_-30px_oklch(0.72_0.2_245/0.5)]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[color:var(--electric)]/10 via-transparent to-[color:var(--violet-glow)]/10" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[color:var(--electric)] to-[color:var(--violet-glow)] shadow-[0_0_20px_oklch(0.72_0.2_245/0.6)]">
            <span className="font-display text-[10px] font-bold tracking-wider text-white">
              KAI
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0a0a14] bg-emerald-400 animate-pulse" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">KAI Assistant</div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
              online · ready to chat
            </div>
          </div>
        </div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--cyan-glow)]">
          v1.0
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="mt-3 flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((m) => (
          <ChatBubble key={m.id} msg={m} />
        ))}
        {typing && (
          <div className="flex items-end gap-2">
            <ChatAvatar role="kai" />
            <div className="rounded-2xl rounded-bl-sm border border-white/5 bg-white/5 px-3.5 py-2.5">
              <div className="flex items-center gap-1">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[color:var(--cyan-glow)] animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[color:var(--cyan-glow)] animate-bounce"
                  style={{ animationDelay: "120ms" }}
                />
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[color:var(--cyan-glow)] animate-bounce"
                  style={{ animationDelay: "240ms" }}
                />
                <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  KAI is thinking
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggested prompts */}
      {messages.length <= 1 && !typing && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {SUGGESTED_PROMPTS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 transition-colors hover:border-[color:var(--electric)]/60 hover:bg-white/10 hover:text-white"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="mt-3 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 transition-colors focus-within:border-[color:var(--electric)]/60 focus-within:bg-white/10"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message KAI…"
          className="flex-1 bg-transparent text-sm text-white placeholder:text-muted-foreground focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || typing}
          aria-label="Send"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[color:var(--electric)] to-[color:var(--violet-glow)] text-white transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

function ChatAvatar({ role }: { role: "user" | "kai" }) {
  if (role === "kai") {
    return (
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[color:var(--electric)] to-[color:var(--violet-glow)] font-display text-[9px] font-bold tracking-wider text-white shadow-[0_0_16px_oklch(0.72_0.2_245/0.5)]">
        KAI
      </div>
    );
  }
  return (
    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 font-display text-[11px] font-semibold text-white">
      K
    </div>
  );
}

function ChatBubble({ msg }: { msg: ChatMsg }) {
  const isUser = msg.role === "user";
  const time = new Date(msg.time).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const html = msg.text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  return (
    <div className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : ""}`}>
      <ChatAvatar role={msg.role} />
      <div
        className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "rounded-br-sm bg-gradient-to-br from-[color:var(--electric)] to-[color:var(--violet-glow)] text-white shadow-[0_10px_30px_-15px_oklch(0.72_0.2_245/0.8)]"
            : "rounded-bl-sm border border-white/5 bg-white/5 text-white/95"
        }`}
      >
        <div dangerouslySetInnerHTML={{ __html: html }} />
        <div
          className={`mt-1 font-mono text-[9px] uppercase tracking-widest ${
            isUser ? "text-white/70" : "text-muted-foreground"
          }`}
        >
          {time}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Home Cards (below hero) ---------------- */

const HOME_CARDS: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}[] = [
  { icon: Rocket, label: "Current Mission", value: "Ship KAI v1.0", href: "#mission" },
  { icon: Sparkles, label: "Latest Project", value: "AstroScope", href: "#projects" },
  { icon: Telescope, label: "Upcoming Goals", value: "Open-source AI", href: "#timeline" },
  { icon: Signal, label: "AI Status", value: "All systems operational" },
  { icon: Command, label: "Quick Access", value: "Press ⌘K anywhere" },
  { icon: Zap, label: "Productivity", value: "Deep focus · 04:12h" },
];

function HomeCards() {
  const spans = [
    "sm:col-span-4 lg:col-span-5",
    "sm:col-span-4 lg:col-span-4 lg:mt-6",
    "sm:col-span-4 lg:col-span-3 lg:mt-2",
    "sm:col-span-4 lg:col-span-4",
    "sm:col-span-4 lg:col-span-3 lg:mt-6",
    "sm:col-span-4 lg:col-span-5 lg:mt-1",
  ];
  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-24">
      <p className="mb-6 font-hand text-xl text-white/70">
        a few things running right now ✧
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-8 lg:grid-cols-12">
        {HOME_CARDS.map((c, i) => {
          const inner = (
            <>
              <span className="gradient-border-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[color:var(--lavender)]/15 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative flex items-start justify-between">
                <div className="glass-strong flex h-9 w-9 items-center justify-center rounded-xl">
                  <c.icon className="h-4 w-4 text-[color:var(--cyan-glow)]" />
                </div>
                {c.href && (
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-white" />
                )}
              </div>
              <div className="relative mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--lavender)]/90">
                {c.label}
              </div>
              <div className="relative mt-1.5 font-display text-lg font-medium text-white">
                {c.value}
              </div>
            </>
          );
          const className = `group gradient-border relative overflow-hidden rounded-[1.75rem] glass p-5 transition-all hover-lift hover:[&]:-translate-y-1 ${spans[i]}`;
          return c.href ? (
            <a key={c.label} href={c.href} className={className}>
              {inner}
            </a>
          ) : (
            <div key={c.label} className={className}>
              {inner}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Section wrapper ---------------- */

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-6 py-28">
      <div className="mb-12 flex flex-col gap-3">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.35em] text-[color:var(--cyan-glow)]">
          <span className="h-px w-6 bg-[color:var(--cyan-glow)]/50" />
          {eyebrow}
        </div>
        <h2 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h2>
        {intro && (
          <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
            {intro}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

/* ---------------- About ---------------- */

function GeometricAvatar() {
  return (
    <div className="relative aspect-square w-full max-w-sm">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[color:var(--electric)]/30 via-transparent to-[color:var(--violet-glow)]/30 blur-2xl" />
      <svg viewBox="0 0 200 200" className="relative h-full w-full">
        <defs>
          <linearGradient id="av" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.82 0.16 205)" />
            <stop offset="0.5" stopColor="oklch(0.72 0.2 245)" />
            <stop offset="1" stopColor="oklch(0.68 0.22 300)" />
          </linearGradient>
        </defs>
        <g className="animate-rotate-slow" style={{ transformOrigin: "100px 100px" }}>
          <polygon
            points="100,20 170,60 170,140 100,180 30,140 30,60"
            fill="none"
            stroke="url(#av)"
            strokeWidth="1.5"
            opacity="0.5"
          />
        </g>
        <g
          className="animate-rotate-slow"
          style={{ transformOrigin: "100px 100px", animationDuration: "24s", animationDirection: "reverse" }}
        >
          <polygon
            points="100,40 150,70 150,130 100,160 50,130 50,70"
            fill="none"
            stroke="url(#av)"
            strokeWidth="1.5"
            opacity="0.7"
          />
        </g>
        <polygon
          points="100,60 130,80 130,120 100,140 70,120 70,80"
          fill="url(#av)"
          opacity="0.9"
        />
        <circle cx="100" cy="100" r="6" fill="white" />
      </svg>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full glass px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        entity :: kashika
      </div>
    </div>
  );
}

function About() {
  const interests = [
    "Artificial Intelligence",
    "Astronomy",
    "Aerospace",
    "Automation",
    "Creative Coding",
    "Engineering",
  ];
  const tags = ["#student-dev", "Class 12", "AI Enthusiast", "Full Stack"];
  return (
    <Section
      id="about"
      eyebrow="Operator profile"
      title={
        <>
          Hi, I&apos;m <span className="text-gradient">Kashika</span>.
        </>
      }
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex justify-center lg:justify-start">
          <GeometricAvatar />
        </div>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <Badge
                key={t}
                variant="outline"
                className="rounded-full border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white"
              >
                {t}
              </Badge>
            ))}
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            I build software from a small desk that feels bigger than the room.
            KAI is my personal operating system — a place to route ideas about
            AI, space, and elegant engineering into working things.
          </p>
          <div>
            <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[color:var(--cyan-glow)]">
              Interested in
            </div>
            <div className="flex flex-wrap gap-2">
              {interests.map((i) => (
                <span
                  key={i}
                  className="glass rounded-full px-3 py-1.5 text-sm text-white hover:border-[color:var(--electric)]/60 transition-colors"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
          <blockquote className="glass-strong rounded-2xl p-6 text-lg leading-relaxed text-white">
            <span className="mr-2 font-display text-4xl text-[color:var(--electric)]">
              &ldquo;
            </span>
            I enjoy building software that solves real problems while making
            technology feel a little magical.
          </blockquote>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Mission ---------------- */

const MISSION = [
  {
    icon: Rocket,
    title: "Mission",
    body: "Ship intelligent, beautifully engineered tools that make abstract ideas tangible.",
  },
  {
    icon: Telescope,
    title: "Vision",
    body: "A world where students can prototype spacecraft, AI, and physics from a laptop.",
  },
  {
    icon: Brain,
    title: "Currently Learning",
    body: "Deep learning fundamentals, systems design, and orbital mechanics.",
  },
  {
    icon: Orbit,
    title: "Future Goals",
    body: "Contribute to open-source AI, publish research, and build for aerospace.",
  },
];

function Mission() {
  return (
    <Section
      id="mission"
      eyebrow="Directive log"
      title="Mission control"
      intro="Four coordinates that keep the ship pointed forward."
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {MISSION.map((m, i) => {
          const layout = [
            "lg:col-span-7",
            "lg:col-span-5 lg:mt-10",
            "lg:col-span-5 lg:-mt-4",
            "lg:col-span-7 lg:mt-2",
          ][i];
          return (
            <div
              key={m.title}
              className={`group gradient-border relative overflow-hidden rounded-[2rem] glass p-7 hover-lift hover:[&]:-translate-y-1 ${layout}`}
            >
              <span className="gradient-border-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[color:var(--lavender)]/15 blur-3xl animate-halo" />
              <div className="relative flex items-start gap-5">
                <div className="glass-strong flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
                  <m.icon className="h-5 w-5 text-[color:var(--cyan-glow)]" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--lavender)]">
                    {m.title}
                  </div>
                  <p className="mt-2.5 text-lg font-light leading-relaxed text-white/90">
                    {m.body}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------------- Projects ---------------- */

type Project = {
  id: string;
  name: string;
  tagline: string;
  status: "Live" | "Beta" | "In Orbit" | "Prototype";
  stack: string[];
  tags: string[];
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  technologies: string[];
  lessons: string[];
  roadmap: string[];
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
};

const PROJECTS: Project[] = [
  {
    id: "astro-scope",
    name: "AstroScope",
    tagline: "A window to the cosmos — object viewer & orbital tracker.",
    status: "In Orbit",
    stack: ["React", "TypeScript", "Three.js", "NASA API"],
    tags: ["astronomy", "visualization", "webgl"],
    overview:
      "AstroScope turns raw astronomical data into an interactive lens on the sky, letting anyone track objects and study orbits without leaving the browser.",
    problem:
      "Astronomy tools are either too casual (star maps) or too academic. Nothing bridges wonder and rigor for students.",
    solution:
      "A curated 3D viewer that layers NASA data over interactive orbital models, with contextual explanations at every step.",
    architecture:
      "React frontend with a Three.js render layer, Web Worker for orbital math, and a caching proxy for NASA API responses.",
    technologies: ["React", "Three.js", "Web Workers", "NASA Open APIs"],
    lessons: [
      "Performance budgets matter more than fancy shaders.",
      "Numerical stability > raw precision for teaching orbits.",
    ],
    roadmap: [
      "Real-time ISS pass predictions",
      "AR mode on mobile",
      "Multi-body simulation toggle",
    ],
    icon: Telescope,
    accent: "from-[color:var(--cyan-glow)] to-[color:var(--electric)]",
  },
  {
    id: "focusly",
    name: "Focusly",
    tagline: "A minimalist focus companion with adaptive sessions.",
    status: "Live",
    stack: ["React", "TypeScript", "TailwindCSS", "SQLite"],
    tags: ["productivity", "wellness", "local-first"],
    overview:
      "Focusly reshapes pomodoro sessions using your actual focus patterns instead of a fixed 25/5 clock.",
    problem:
      "Static timers ignore that focus isn't linear. Most productivity apps also over-collect data.",
    solution:
      "Adaptive session lengths, ambient soundscapes, and 100% local storage — no accounts, no cloud.",
    architecture:
      "Client-only React app with a SQLite (via WASM) local store and a small ML heuristic for session tuning.",
    technologies: ["React", "SQLite WASM", "TailwindCSS"],
    lessons: [
      "Local-first is a UX feature, not just privacy.",
      "Sound design changes the whole product.",
    ],
    roadmap: [
      "Cross-device sync via encrypted CRDT",
      "Study-buddy multiplayer sessions",
    ],
    icon: Zap,
    accent: "from-[color:var(--electric)] to-[color:var(--violet-glow)]",
  },
  {
    id: "atlas",
    name: "Atlas",
    tagline: "AI-assisted moodboard for students.",
    status: "Beta",
    stack: ["React", "TypeScript", "AI APIs"],
    tags: ["creativity", "education", "ai"],
    overview:
      "Atlas helps students collect, cluster, and remix visual references with an AI collaborator that understands intent — not just tags.",
    problem:
      "Traditional moodboards are static piles of images. Students need a tool that surfaces connections and sparks direction.",
    solution:
      "An AI-assisted canvas that groups references, suggests palettes, and generates thematic bridges between disparate ideas.",
    architecture:
      "React canvas with drag-and-drop, embeddings-based clustering, and an AI gateway for prompt-driven suggestions.",
    technologies: ["React", "TypeScript", "AI APIs"],
    lessons: [
      "Suggestion beats generation for creative tools.",
      "Layout is the interface — spacing carries meaning.",
    ],
    roadmap: [
      "Collaborative boards",
      "Export to Figma",
      "Voice-driven curation",
    ],
    icon: Palette,
    accent: "from-[color:var(--violet-glow)] to-[color:var(--cyan-glow)]",
  },
  {
    id: "gravity-sandbox",
    name: "Gravity Sandbox",
    tagline: "N-body sandbox for playing with the universe.",
    status: "Prototype",
    stack: ["TypeScript", "WebGL", "GPU compute"],
    tags: ["simulation", "gpgpu", "space"],
    overview:
      "Drop planets. Fling stars. Watch orbits emerge or collapse — a physically grounded playground for gravitational systems.",
    problem:
      "Gravity is famously non-intuitive. Reading equations doesn't build feel.",
    solution:
      "A GPU-accelerated N-body sim with predictive trails and one-tap presets (binary stars, Lagrange points).",
    architecture:
      "WebGL compute shaders push physics off-thread, with a React shell for controls.",
    technologies: ["WebGL", "GLSL", "TypeScript"],
    lessons: [
      "Numerical integrators are personalities — pick one carefully.",
      "Presets are the real UI.",
    ],
    roadmap: [
      "Relativity mode (approximation)",
      "Shareable universes",
      "Time reversal debugger",
    ],
    icon: Orbit,
    accent: "from-[color:var(--cyan-glow)] to-[color:var(--violet-glow)]",
  },
  {
    id: "kai",
    name: "KAI",
    tagline: "This portfolio, running as an AI operating system.",
    status: "Live",
    stack: ["React", "TypeScript", "TailwindCSS", "TanStack"],
    tags: ["portfolio", "design", "ai-ui"],
    overview:
      "KAI is the site you're using now — a hand-built OS-shaped shell to route visitors through Kashika's work and mind.",
    problem:
      "Most student portfolios feel like resumes. Nothing conveys taste or engineering.",
    solution:
      "Treat the portfolio as a product: a bootable, keyboarded, animated interface with real information hierarchy.",
    architecture:
      "TanStack Start on the edge, Tailwind v4 design tokens, semantic sections, and a small custom motion system.",
    technologies: ["TanStack Start", "TypeScript", "Tailwind v4"],
    lessons: [
      "Constraint (dark, glass, grid) makes the surface calmer, not smaller.",
      "Every animation earns its frame.",
    ],
    roadmap: [
      "Voice-controlled KAI mode",
      "Live telemetry from real projects",
      "Blog CMS via markdown",
    ],
    icon: Sparkles,
    accent: "from-[color:var(--electric)] to-[color:var(--violet-glow)]",
  },
];

function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <Section
      id="projects"
      eyebrow="Deployed payloads"
      title="Projects"
      intro="Software I've launched, most of them still running quietly somewhere."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {PROJECTS.map((p, i) => (
          <div
            key={p.id}
            className={
              i === 0
                ? "lg:col-span-4"
                : i === 1
                  ? "lg:col-span-2"
                  : i === 2
                    ? "lg:col-span-2 lg:mt-6"
                    : i === 3
                      ? "lg:col-span-2 lg:-mt-2"
                      : "lg:col-span-2 lg:mt-4"
            }
          >
            <ProjectCard project={p} onOpen={() => setOpen(p)} />
          </div>
        ))}
      </div>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const Icon = project.icon;
  return (
    <article className="group relative overflow-hidden rounded-2xl glass p-5 hover-lift hover:border-[color:var(--electric)]/40">
      <div
        className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${project.accent} opacity-20 blur-3xl transition-opacity group-hover:opacity-40`}
      />
      <div className="relative">
        <div className="mb-5 flex items-start justify-between">
          <div className="glass-strong flex h-11 w-11 items-center justify-center rounded-xl">
            <Icon className="h-5 w-5 text-white" />
          </div>
          <Badge className="rounded-full border-white/15 bg-white/5 font-mono text-[10px] uppercase tracking-widest text-white">
            <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--cyan-glow)]" />
            {project.status}
          </Badge>
        </div>
        <h3 className="font-display text-2xl font-semibold text-white">
          {project.name}
        </h3>
        <p className="mt-2 min-h-[3rem] text-sm text-muted-foreground">
          {project.tagline}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span
              key={s}
              className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
          <a
            href="https://github.com/404XKS"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-sm font-medium text-white transition-colors hover:text-[color:var(--cyan-glow)]"
          >
            View Project <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            onClick={onOpen}
            className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground hover:text-white"
          >
            Details →
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto border-white/10 bg-[#0a0a12]/95 p-0 text-white backdrop-blur-2xl">
        {project && (
          <div>
            <div
              className={`relative h-40 overflow-hidden bg-gradient-to-br ${project.accent}`}
            >
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/70">
                    /kai/projects/{project.id}
                  </div>
                  <DialogTitle className="font-display text-3xl">
                    {project.name}
                  </DialogTitle>
                </div>
                <Badge className="rounded-full bg-black/40 font-mono text-[10px] uppercase tracking-widest text-white">
                  {project.status}
                </Badge>
              </div>
            </div>

            <div className="space-y-6 px-6 py-6">
              <DialogHeader className="space-y-2">
                <DialogDescription className="text-base text-muted-foreground">
                  {project.tagline}
                </DialogDescription>
              </DialogHeader>

              <DetailBlock label="Overview" body={project.overview} />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailBlock label="Problem" body={project.problem} />
                <DetailBlock label="Solution" body={project.solution} />
              </div>
              <DetailBlock label="Architecture" body={project.architecture} />

              <div>
                <SectionLabel>Technologies</SectionLabel>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <ListBlock label="Lessons Learned" items={project.lessons} />
                <ListBlock label="Future Roadmap" items={project.roadmap} />
              </div>

              <div className="glass rounded-xl p-4">
                <SectionLabel>Animated Preview</SectionLabel>
                <div className="mt-3 relative h-40 overflow-hidden rounded-lg bg-black/40">
                  <div className="absolute inset-0 bg-grid opacity-40" />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-30 animate-aurora`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <project.icon className="h-14 w-14 text-white/90" />
                  </div>
                  <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--cyan-glow)] to-transparent animate-scan" />
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--cyan-glow)]">
      {children}
    </div>
  );
}
function DetailBlock({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <SectionLabel>{label}</SectionLabel>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {body}
      </p>
    </div>
  );
}
function ListBlock({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <SectionLabel>{label}</SectionLabel>
      <ul className="mt-2 space-y-1.5">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-white">
            <ChevronRight className="mt-0.5 h-3.5 w-3.5 text-[color:var(--cyan-glow)]" />
            <span className="text-muted-foreground">{i}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Skills ---------------- */

const SKILLS = [
  { icon: Code2, name: "Frontend", items: "React · Tailwind · Motion" },
  { icon: Layers, name: "Backend", items: "Node · APIs · SQLite" },
  { icon: Brain, name: "AI", items: "LLMs · Prompting · Agents" },
  { icon: Terminal, name: "Programming", items: "TS · JS · Python · C++" },
  { icon: Wrench, name: "Tools", items: "Git · Vite · Vercel" },
  { icon: Palette, name: "Design", items: "Figma · Tokens · UX" },
];

function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Signal profile"
      title="Skills matrix"
      intro="Floating modules. Each one lights up when you look at it."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {SKILLS.map((s, i) => (
          <div
            key={s.name}
            className="group relative overflow-hidden rounded-2xl glass p-5 hover-lift hover:border-[color:var(--electric)]/60 hover:shadow-[0_20px_50px_-15px_oklch(0.72_0.2_245/0.6)]"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[color:var(--electric)]/0 to-[color:var(--violet-glow)]/0 group-hover:from-[color:var(--electric)]/10 group-hover:to-[color:var(--violet-glow)]/10 transition-colors" />
            <s.icon className="h-6 w-6 text-[color:var(--cyan-glow)] transition-transform group-hover:scale-110" />
            <div className="mt-4 font-display text-lg font-semibold text-white">
              {s.name}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {s.items}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Timeline ---------------- */

const TIMELINE = [
  { year: "2020", title: "Started programming", body: "First lines of code — Python, then curiosity took over." },
  { year: "2022", title: "Web development", body: "HTML → CSS → JS → React. Built small sites for practice." },
  { year: "2023", title: "First AI project", body: "Wrote a tiny classifier and understood how much I didn't know." },
  { year: "2023–2024", title: "Arduino & hardware", body: "Moved bits into atoms — sensors, motors, and microcontrollers." },
  { year: "2024", title: "Systems & tooling", body: "Deep dives into design systems, DX, and building for the long run." },
  { year: "2025", title: "KAI started", body: "Began designing this personal operating system to route my work." },
  { year: "2026+", title: "Future goals", body: "Contribute to open-source AI. Build for aerospace. Publish." },
];

const RECENT_NOTES = [
  { when: "this week", text: "Softened KAI's whole interface — more moonlight, less dashboard." },
  { when: "last month", text: "Gave KAI a voice. She's curious now, not just correct." },
  { when: "ongoing", text: "Reading about orbital mechanics before bed. It's working. Mostly." },
];

function Timeline() {
  return (
    <Section
      id="timeline"
      eyebrow="Flight recorder"
      title="How I got here"
      intro="A quiet log of the years, kept mostly for myself."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.55fr_1fr]">
        <ol className="relative pl-8">
          <span className="absolute left-0 top-2 bottom-6 w-px bg-gradient-to-b from-[color:var(--cyan-glow)]/50 via-[color:var(--lavender)]/25 to-transparent" />
          {TIMELINE.map((t, i) => (
            <li
              key={t.year}
              className={`relative mb-8 last:mb-0 ${i % 2 ? "lg:ml-8" : ""}`}
            >
              <span className="absolute -left-[38px] top-5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#070917] ring-1 ring-[color:var(--lavender)]/50">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--cyan-glow)] animate-twinkle" />
              </span>
              <div className="group gradient-border relative overflow-hidden rounded-[1.75rem] glass p-6 hover-lift hover:[&]:-translate-y-1">
                <span className="gradient-border-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--cyan-glow)]/90">
                  {t.year}
                </div>
                <div className="mt-2 font-display text-xl font-medium text-white">
                  {t.title}
                </div>
                <p className="mt-1.5 text-sm font-light leading-relaxed text-muted-foreground">
                  {t.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <aside className="lg:mt-10">
          <div className="gradient-border relative overflow-hidden rounded-[2rem] glass-strong p-7">
            <span className="gradient-border-glow" />
            <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[color:var(--lavender)]/20 blur-3xl animate-halo" />
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--lavender)]">
              Margin notes
            </div>
            <ul className="mt-5 space-y-5">
              {RECENT_NOTES.map((n) => (
                <li key={n.text} className="relative pl-5">
                  <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-[color:var(--cyan-glow)]/80" />
                  <p className="font-hand text-lg leading-snug text-white/90">
                    {n.text}
                  </p>
                  <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
                    {n.when}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-7 border-t border-white/5 pt-5">
              <p className="text-sm font-light italic leading-relaxed text-muted-foreground">
                &ldquo;We are a way for the cosmos to know itself.&rdquo;
              </p>
              <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground/70">
                — Carl Sagan
              </span>
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}


/* ---------------- Tech Stack ---------------- */

const STACK = [
  { name: "React", level: 90, hue: "220" },
  { name: "TypeScript", level: 85, hue: "245" },
  { name: "JavaScript", level: 90, hue: "50" },
  { name: "Node.js", level: 75, hue: "140" },
  { name: "HTML", level: 95, hue: "20" },
  { name: "CSS", level: 88, hue: "200" },
  { name: "TailwindCSS", level: 92, hue: "195" },
  { name: "Git", level: 82, hue: "15" },
  { name: "GitHub", level: 85, hue: "270" },
  { name: "SQLite", level: 70, hue: "215" },
  { name: "Python", level: 78, hue: "100" },
  { name: "AI APIs", level: 65, hue: "295" },
];

function TechStack() {
  return (
    <Section
      id="stack"
      eyebrow="Instruments"
      title="Tech stack"
      intro="The tools I reach for when the runway lights come on."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {STACK.map((t) => (
          <div
            key={t.name}
            className="group glass rounded-xl p-4 hover-lift hover:border-[color:var(--electric)]/50"
          >
            <div className="flex items-center justify-between">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-md font-mono text-xs font-bold text-white"
                style={{
                  background: `linear-gradient(135deg, oklch(0.55 0.2 ${t.hue}), oklch(0.7 0.22 ${t.hue}))`,
                }}
              >
                {t.name[0]}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {t.level}%
              </span>
            </div>
            <div className="mt-3 font-display text-sm font-semibold text-white">
              {t.name}
            </div>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full bg-gradient-to-r from-[color:var(--cyan-glow)] to-[color:var(--violet-glow)] transition-[width] duration-700 group-hover:opacity-100"
                style={{ width: `${t.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Metrics ---------------- */

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const start = performance.now();
          const dur = 1200;
          const step = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(to * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          io.disconnect();
        }
      });
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

const METRICS = [
  { label: "Projects built", value: 14 },
  { label: "Years coding", value: 5 },
  { label: "Technologies", value: 22 },
  { label: "Certificates", value: 20 },
  { label: "Experiments", value: 48 },
  { label: "Portfolio versions", value: 6 },
];

function Metrics() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-16">
      <div className="glass-strong rounded-3xl p-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {METRICS.map((m) => (
            <div key={m.label}>
              <div className="font-display text-4xl font-bold text-white sm:text-5xl">
                <Counter to={m.value} suffix="+" />
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Engineering Principles ---------------- */

const PRINCIPLES = [
  { title: "Modular architecture", body: "Small parts that trust each other." },
  { title: "Readable code", body: "Written for the person on-call at 2am." },
  { title: "Accessibility", body: "If it isn't reachable, it isn't shipped." },
  { title: "Scalability", body: "Design for one, plan for a million." },
  { title: "Performance", body: "Every millisecond is user attention." },
  { title: "Problem solving", body: "Steel-man the problem first." },
  { title: "Curiosity", body: "The best debugger is a question." },
  { title: "Continuous learning", body: "Stay a beginner on purpose." },
];

function Principles() {
  return (
    <Section
      id="principles"
      eyebrow="Operating manual"
      title={
        <>
          Things I try to <span className="text-lavender-gradient">hold to</span>
        </>
      }
      intro="Whether anyone's watching or not."
    >
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {PRINCIPLES.map((p, i) => (
          <div
            key={p.title}
            className={`group gradient-border relative break-inside-avoid overflow-hidden rounded-[1.75rem] glass hover-lift hover:[&]:-translate-y-1 ${
              i % 3 === 0 ? "p-7" : "p-5"
            }`}
          >
            <span className="gradient-border-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[color:var(--lavender)]/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--cyan-glow)]/80">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div
              className={`mt-2 font-display font-medium text-white ${
                i % 3 === 0 ? "text-2xl" : "text-lg"
              }`}
            >
              {p.title}
            </div>
            <p className="mt-1.5 text-sm font-light leading-relaxed text-muted-foreground">
              {p.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}


/* ---------------- (Build log removed — notes folded into Timeline) ---------------- */


/* ---------------- Contact ---------------- */

function Contact() {
  const [sending, setSending] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Signal received", {
        description: "KAI has queued your message. Reply on the next uplink.",
      });
      (e.target as HTMLFormElement).reset();
    }, 900);
  };
  return (
    <Section
      id="contact"
      eyebrow="Open channel"
      title="Contact"
      intro="The comms panel is open. Say hello, share ideas, or just wave."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-3">
          {[
            { icon: Github, label: "GitHub", value: "github.com/404XKS", href: "https://github.com/404XKS" },
            { icon: MessageCircle, label: "Discord", value: "poizonivy0441", href: null },
            { icon: Instagram, label: "Instagram", value: "@kash.ikaxoxo", href: "https://instagram.com/kash.ikaxoxo" },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href ?? "#"}
              target={c.href ? "_blank" : undefined}
              rel={c.href ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (!c.href) {
                  e.preventDefault();
                  navigator.clipboard?.writeText(c.value).catch(() => {});
                  toast(`${c.label} copied`, { description: c.value });
                }
              }}
              className="group flex items-center justify-between rounded-xl glass p-4 hover-lift hover:border-[color:var(--electric)]/50"
            >
              <div className="flex items-center gap-3">
                <div className="glass-strong flex h-10 w-10 items-center justify-center rounded-lg">
                  <c.icon className="h-4 w-4 text-[color:var(--cyan-glow)]" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="text-sm text-white">{c.value}</div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          ))}
        </div>
        <form
          onSubmit={onSubmit}
          className="glass-strong space-y-4 rounded-2xl p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Callsign
              </span>
              <Input
                required
                placeholder="Your name"
                className="border-white/10 bg-white/5 text-white placeholder:text-muted-foreground"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Frequency
              </span>
              <Input
                type="email"
                required
                placeholder="you@domain.com"
                className="border-white/10 bg-white/5 text-white placeholder:text-muted-foreground"
              />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Transmission
            </span>
            <Textarea
              required
              rows={5}
              placeholder="What are you building?"
              className="border-white/10 bg-white/5 text-white placeholder:text-muted-foreground"
            />
          </label>
          <Button
            type="submit"
            disabled={sending}
            className="h-11 rounded-full bg-gradient-to-r from-[color:var(--electric)] to-[color:var(--violet-glow)] px-6 text-white"
          >
            {sending ? (
              <>
                <Signal className="mr-2 h-4 w-4 animate-pulse" /> Transmitting...
              </>
            ) : (
              <>
                <Signal className="mr-2 h-4 w-4" /> Send transmission
              </>
            )}
          </Button>
        </form>
      </div>
    </Section>
  );
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <KaiMark className="h-6 w-6" />
          <div className="font-display text-sm font-semibold text-white">
            KAI
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            v1.0
          </span>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Built with curiosity · Powered by KAI · © Kashika
        </p>
        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--cyan-glow)]" />
          uplink stable
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Command Palette + Easter Eggs ---------------- */

function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const items = NAV.map((n) => ({
    id: n.id,
    label: `Go to ${n.label}`,
    action: () => {
      document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" });
      onClose();
    },
  }));
  const filtered = items.filter((i) =>
    i.label.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg border-white/10 bg-[#0a0a12]/95 p-0 text-white backdrop-blur-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Command palette</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <Command className="h-4 w-4 text-[color:var(--cyan-glow)]" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search KAI..."
            className="w-full bg-transparent text-sm text-white placeholder:text-muted-foreground focus:outline-none"
          />
          <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted-foreground">
            esc
          </kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.map((i) => (
            <button
              key={i.id}
              onClick={i.action}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-white hover:bg-white/5"
            >
              <span>{i.label}</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="px-3 py-6 text-center text-sm text-muted-foreground">
              No signal.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function useEasterEggs(setSecret: (b: boolean) => void) {
  useEffect(() => {
    console.log(
      "%cKAI :: Kashika Access Interface",
      "color:#7dd3fc;font-size:16px;font-weight:bold;",
    );
    console.log(
      "%cIf you're reading this, you're already inside. Try the Konami code.",
      "color:#a78bfa",
    );
    const seq = [
      "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
      "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight",
      "b","a",
    ];
    let idx = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === seq[idx]) {
        idx++;
        if (idx === seq.length) {
          setSecret(true);
          toast.success("Secret AI mode unlocked", {
            description: "KAI is watching the sky now.",
          });
          idx = 0;
        }
      } else {
        idx = 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSecret]);
}

function Satellite2D() {
  return (
    <div className="pointer-events-none fixed bottom-8 left-8 z-40 animate-float-slow">
      <div className="relative flex items-center gap-2 rounded-full glass-strong px-3 py-1.5 shadow-[0_10px_40px_-10px_oklch(0.72_0.2_245/0.6)]">
        <Satellite className="h-4 w-4 text-[color:var(--cyan-glow)]" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-white">
          orbit :: 408 km
        </span>
      </div>
    </div>
  );
}

/* ---------------- App root ---------------- */

export default function KAIApp() {
  const [booting, setBooting] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [secret, setSecret] = useState(false);
  useEasterEggs(setSecret);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[#050505] text-foreground">
      {booting && <BootSequence onDone={() => setBooting(false)} />}
      {!booting && (
        <>
          <TopNav onCmd={() => setCmdOpen(true)} />
          <main>
            <Hero />
            <HomeCards />
            <About />
            <Mission />
            <Projects />
            <Metrics />
            <Skills />
            <Timeline />
            <TechStack />
            <Principles />
            <Contact />

          </main>
          <Footer />
          {secret && <Satellite2D />}
          <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
          <Toaster theme="dark" position="bottom-right" />
        </>
      )}
    </div>
  );
}
