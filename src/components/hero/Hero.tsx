"use client";

import Image from "next/image";
import type { MouseEvent as ReactMouseEvent, RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { GitBranch, Mail, Network, type LucideIcon } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { MotionStyle, MotionValue } from "framer-motion";

const HEADLINE = "Isa Shaikh";
const GLITCH_INTERVAL_MS = 4000;
const GLITCH_DURATION_MS = 620;
const TYPEWRITER_LINES = [
  "Full-Stack & AI Engineer building software that creates lasting value.",
"4th-Year BE in Electronics & Computer Science @ Shree L.R. Tiwari College of Engineering.",
"Architecting scalable applications with simplicity and precision.",
"Innovating beyond the obvious through thoughtful software design.",
"Transforming ideas into modern web, desktop, and mobile experiences.",
"Building technology that is practical, intuitive, and impactful.",
"Learning relentlessly. Building consistently. Improving continuously."
] as const;
const TYPE_DELAY_MS = 34;
const DELETE_DELAY_MS = 18;
const TYPE_PAUSE_MS = 2000;
const DELETE_PAUSE_MS = 520;
const PREMIUM_EASE = [0.16, 1, 0.3, 1] as const;
const PREMIUM_TRANSITION = {
  duration: 0.8,
  ease: PREMIUM_EASE,
};
const MAGNETIC_SPRING = {
  stiffness: 150,
  damping: 15,
};

type FluidShape = {
  className: string;
  transition: {
    duration: number;
    repeat: number;
  };
  x: number[];
  y: number[];
  scale: number[];
};

type TypewriterMode = "typing" | "deleting";

type SocialLink = {
  href: string;
  icon: LucideIcon;
  label: string;
};

type MouseMotionHandlers<T extends HTMLElement> = {
  handleMouseLeave: () => void;
  handleMouseMove: (event: ReactMouseEvent<T>) => void;
  localX: MotionValue<number>;
  localY: MotionValue<number>;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  ref: RefObject<T | null>;
};

const SOCIAL_LINKS: SocialLink[] = [
  {
    href: "https://www.linkedin.com/in/isa-shaikh-exe/",
    icon: Network,
    label: "LinkedIn",
  },
  {
    href: "https://github.com/IsaShaikh",
    icon: GitBranch,
    label: "GitHub",
  },
  {
    href: "mailto:isashaikh2005@gmail.com",
    icon: Mail,
    label: "Email",
  },
];

const fluidShapes: FluidShape[] = [
  {
    className:
      "left-[-12rem] top-[-8rem] h-[32rem] w-[32rem] bg-[var(--theme-color)] opacity-[0.12]",
    transition: {
      duration: 14,
      repeat: Infinity,
    },
    x: [0, 52, 18, 0],
    y: [0, 28, 72, 0],
    scale: [1, 1.16, 0.92, 1],
  },
  {
    className:
      "right-[-16rem] top-[6%] h-[38rem] w-[38rem] bg-sky-950/55",
    transition: {
      duration: 15,
      repeat: Infinity,
    },
    x: [0, -64, -22, 0],
    y: [0, 44, -18, 0],
    scale: [1, 0.9, 1.1, 1],
  },
  {
    className:
      "bottom-[-18rem] left-[22%] h-[34rem] w-[34rem] bg-[var(--theme-color)] opacity-[0.1]",
    transition: {
      duration: 12,
      repeat: Infinity,
    },
    x: [0, 38, -48, 0],
    y: [0, -34, -8, 0],
    scale: [1, 1.12, 0.95, 1],
  },
  {
    className:
      "right-[18%] bottom-[12%] h-[24rem] w-[24rem] bg-blue-950/45",
    transition: {
      duration: 10,
      repeat: Infinity,
    },
    x: [0, -28, 36, 0],
    y: [0, -22, 28, 0],
    scale: [1, 0.88, 1.14, 1],
  },
];

function FluidBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-transparent" />
      {fluidShapes.map((shape) => (
        <motion.div
          key={shape.className}
          className={`absolute rounded-full blur-[100px] transform-gpu will-change-transform ${shape.className}`}
          animate={{ x: shape.x, y: shape.y, scale: shape.scale }}
          transition={{ ...shape.transition, ease: PREMIUM_EASE }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,rgba(5,5,5,0.34)_38%,rgba(5,5,5,0.5)_80%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
    </div>
  );
}

function CipherHeadline() {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    let glitchTimer: number | undefined;

    let interval: number | undefined;

    function triggerGlitch() {
      setIsGlitching(true);
      glitchTimer = window.setTimeout(() => {
        setIsGlitching(false);
      }, GLITCH_DURATION_MS);
    }

    const initialTimer = window.setTimeout(() => {
      triggerGlitch();
      interval = window.setInterval(triggerGlitch, GLITCH_INTERVAL_MS);
    }, 700);

    return () => {
      if (interval !== undefined) {
        window.clearInterval(interval);
      }

      window.clearTimeout(initialTimer);

      if (glitchTimer !== undefined) {
        window.clearTimeout(glitchTimer);
      }
    };
  }, []);

  return (
    <h1
      className={`relative max-w-5xl font-mono text-[clamp(3.3rem,8vw,7.9rem)] font-black leading-[0.9] tracking-normal text-zinc-50 ${
        isGlitching ? "cyber-glitch" : ""
      }`}
      data-text={HEADLINE}
      aria-label={HEADLINE}
    >
      {HEADLINE}
    </h1>
  );
}

function useTypewriter() {
  const [lineIndex, setLineIndex] = useState(0);
  const [mode, setMode] = useState<TypewriterMode>("typing");
  const [text, setText] = useState("");

  useEffect(() => {
    const activeLine = TYPEWRITER_LINES[lineIndex];
    let timeout: number;

    if (mode === "typing") {
      if (text.length < activeLine.length) {
        timeout = window.setTimeout(() => {
          setText(activeLine.slice(0, text.length + 1));
        }, TYPE_DELAY_MS);
      } else {
        timeout = window.setTimeout(() => {
          setMode("deleting");
        }, TYPE_PAUSE_MS);
      }
    } else if (text.length > 0) {
      timeout = window.setTimeout(() => {
        setText(activeLine.slice(0, text.length - 1));
      }, DELETE_DELAY_MS);
    } else {
      timeout = window.setTimeout(() => {
        setLineIndex((currentIndex) => (currentIndex + 1) % TYPEWRITER_LINES.length);
        setMode("typing");
      }, DELETE_PAUSE_MS);
    }

    return () => window.clearTimeout(timeout);
  }, [lineIndex, mode, text]);

  return text;
}

function TypewriterSubheadline() {
  const text = useTypewriter();

  return (
    <p className="min-h-[8rem] max-w-2xl text-balance text-lg leading-8 text-zinc-300/88 sm:min-h-[6.75rem] sm:text-xl sm:leading-9 lg:min-h-[4.5rem]">
      <span>{text}</span>
      <motion.span
        aria-hidden="true"
        className="ml-1 font-mono text-[var(--theme-color)]"
        animate={{ opacity: [1, 1, 0, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: PREMIUM_EASE }}
      >
        |
      </motion.span>
    </p>
  );
}

function useMouse<T extends HTMLElement>(): MouseMotionHandlers<T> {
  const ref = useRef<T>(null);
  const localX = useMotionValue(0);
  const localY = useMotionValue(0);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  function handleMouseMove(event: ReactMouseEvent<T>) {
    const bounds = ref.current?.getBoundingClientRect();

    if (!bounds) {
      return;
    }

    const nextX = (event.clientX - bounds.left) / bounds.width;
    const nextY = (event.clientY - bounds.top) / bounds.height;
    const nextLocalX = event.clientX - bounds.left;
    const nextLocalY = event.clientY - bounds.top;

    mouseX.set(Math.min(Math.max(nextX, 0), 1));
    mouseY.set(Math.min(Math.max(nextY, 0), 1));
    localX.set(Math.min(Math.max(nextLocalX, 0), bounds.width));
    localY.set(Math.min(Math.max(nextLocalY, 0), bounds.height));
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return { handleMouseLeave, handleMouseMove, localX, localY, mouseX, mouseY, ref };
}

function MagneticButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(96);
  const glowY = useMotionValue(28);
  const springX = useSpring(rawX, MAGNETIC_SPRING);
  const springY = useSpring(rawY, MAGNETIC_SPRING);
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX}px ${glowY}px, rgba(var(--theme-shadow-rgb), 0.36), rgba(var(--theme-shadow-rgb), 0.12) 32%, transparent 64%)`;
  const buttonStyle: MotionStyle = {
    borderColor: "rgba(var(--theme-shadow-rgb),0.35)",
    boxShadow: "0 0 34px rgba(var(--theme-shadow-rgb),0.18)",
    x: springX,
    y: springY,
  };

  function handlePointerMove(event: ReactMouseEvent<HTMLAnchorElement>) {
    const bounds = buttonRef.current?.getBoundingClientRect();

    if (!bounds) {
      return;
    }

    const pointerX = event.clientX - bounds.left;
    const pointerY = event.clientY - bounds.top;
    const centerX = pointerX - bounds.width / 2;
    const centerY = pointerY - bounds.height / 2;

    rawX.set(centerX * 0.22);
    rawY.set(centerY * 0.3);
    glowX.set(pointerX);
    glowY.set(pointerY);
  }

  function handlePointerLeave() {
    const bounds = buttonRef.current?.getBoundingClientRect();

    rawX.set(0);
    rawY.set(0);
    glowX.set(bounds ? bounds.width / 2 : 96);
    glowY.set(bounds ? bounds.height / 2 : 28);
  }

  return (
    <motion.a
      ref={buttonRef}
      href="#projects"
      className="group relative inline-flex h-14 min-w-48 items-center justify-center overflow-hidden rounded-md border px-7 font-mono text-sm font-bold uppercase tracking-[0.18em] text-[#03120c] outline-none transition-colors duration-300 transform-gpu will-change-transform focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
      onMouseLeave={handlePointerLeave}
      onMouseMove={handlePointerMove}
      style={buttonStyle}
      whileTap={{ scale: 0.97 }}
    >
      <span
        className="absolute inset-px rounded-[5px] opacity-95"
        style={{
          background: "var(--theme-gradient)",
        }}
      />
      <motion.span
        className="absolute inset-0 opacity-90 mix-blend-screen"
        style={{ background: glow }}
      />
      <span className="relative z-10">Explore My Sandbox</span>
    </motion.a>
  );
}

function MagneticSocialButton({ href, icon: Icon, label }: SocialLink) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(82);
  const glowY = useMotionValue(24);
  const springX = useSpring(rawX, MAGNETIC_SPRING);
  const springY = useSpring(rawY, MAGNETIC_SPRING);
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX}px ${glowY}px, rgba(var(--theme-shadow-rgb), 0.24), transparent 62%)`;

  function handlePointerMove(event: ReactMouseEvent<HTMLAnchorElement>) {
    const bounds = buttonRef.current?.getBoundingClientRect();

    if (!bounds) {
      return;
    }

    const pointerX = event.clientX - bounds.left;
    const pointerY = event.clientY - bounds.top;

    rawX.set((pointerX - bounds.width / 2) * 0.16);
    rawY.set((pointerY - bounds.height / 2) * 0.22);
    glowX.set(pointerX);
    glowY.set(pointerY);
  }

  function handlePointerLeave() {
    const bounds = buttonRef.current?.getBoundingClientRect();

    rawX.set(0);
    rawY.set(0);
    glowX.set(bounds ? bounds.width / 2 : 82);
    glowY.set(bounds ? bounds.height / 2 : 24);
  }

  return (
    <motion.a
      ref={buttonRef}
      aria-label={label}
      className="group relative inline-flex h-12 min-w-36 items-center justify-center gap-3 overflow-hidden rounded-md border border-white/10 bg-white/5 px-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-200 backdrop-blur-md transition-colors duration-300 transform-gpu will-change-transform hover:border-[var(--theme-color)] hover:text-zinc-50 hover:shadow-[0_0_15px_rgba(var(--theme-shadow-rgb),0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-color)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
      href={href}
      onMouseLeave={handlePointerLeave}
      onMouseMove={handlePointerMove}
      rel="noreferrer"
      style={{ x: springX, y: springY }}
      target="_blank"
      whileTap={{ scale: 0.97 }}
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      <Icon
        aria-hidden="true"
        className="relative z-10 h-4 w-4 text-zinc-400 transition-all duration-300 group-hover:text-[var(--theme-color)] group-hover:[filter:drop-shadow(0_0_8px_var(--theme-color))]"
        strokeWidth={1.8}
      />
      <span className="relative z-10">{label}</span>
    </motion.a>
  );
}

function SocialActions() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {SOCIAL_LINKS.map((link) => (
        <MagneticSocialButton key={link.label} {...link} />
      ))}
    </div>
  );
}

function ProfilePortrait() {
  const { handleMouseLeave, handleMouseMove, localX, localY, mouseX, mouseY, ref } =
    useMouse<HTMLDivElement>();
  const [isRevealActive, setIsRevealActive] = useState(false);
  const rotateXRaw = useTransform(mouseY, [0, 1], [12, -12]);
  const rotateYRaw = useTransform(mouseX, [0, 1], [-12, 12]);
  const rotateX = useSpring(rotateXRaw, MAGNETIC_SPRING);
  const rotateY = useSpring(rotateYRaw, MAGNETIC_SPRING);
  const revealMask = useMotionTemplate`radial-gradient(100px circle at ${localX}px ${localY}px, black 60%, transparent 100%)`;

  function handleRevealLeave() {
    setIsRevealActive(false);
    handleMouseLeave();
  }

  return (
    <motion.div
      className="relative isolate mx-auto w-full max-w-[23rem] justify-self-center transform-gpu will-change-transform [perspective:1100px] lg:max-w-[30rem] lg:justify-self-end"
      animate={{ y: [-8, 8, -8], scale: [1, 1.01, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: PREMIUM_EASE }}
    >
      <div className="absolute inset-6 rounded-full bg-[rgba(var(--theme-shadow-rgb),0.12)] blur-3xl" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <span className="profile-sonar-pulse absolute inset-0 rounded-lg border border-white/10 will-change-transform" />
        <span className="profile-sonar-pulse absolute inset-0 rounded-lg border border-white/10 will-change-transform [animation-delay:700ms]" />
        <span className="profile-sonar-pulse absolute inset-0 rounded-lg border border-white/10 will-change-transform [animation-delay:1400ms]" />
      </div>
      <motion.div
        ref={ref}
        className="group relative z-10 transform-gpu will-change-transform [transform-style:preserve-3d]"
        onMouseEnter={() => setIsRevealActive(true)}
        onMouseLeave={handleRevealLeave}
        onMouseMove={handleMouseMove}
        style={{ rotateX, rotateY }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 z-30 sm:-inset-[10px]"
        >
          <span className="absolute left-0 top-0 h-9 w-9 border-l-2 border-t-2 border-[var(--theme-color)] shadow-[-4px_-4px_16px_rgba(var(--theme-color-rgb),0.28)] sm:h-12 sm:w-12" />
          <span className="absolute right-0 top-0 h-9 w-9 border-r-2 border-t-2 border-[var(--theme-color)] shadow-[4px_-4px_16px_rgba(var(--theme-color-rgb),0.28)] sm:h-12 sm:w-12" />
          <span className="absolute bottom-0 left-0 h-9 w-9 border-b-2 border-l-2 border-[var(--theme-color)] shadow-[-4px_4px_16px_rgba(var(--theme-color-rgb),0.28)] sm:h-12 sm:w-12" />
          <span className="absolute bottom-0 right-0 h-9 w-9 border-b-2 border-r-2 border-[var(--theme-color)] shadow-[4px_4px_16px_rgba(var(--theme-color-rgb),0.28)] sm:h-12 sm:w-12" />
          <span className="absolute left-1/2 top-0 h-2 w-14 -translate-x-1/2 border-t-2 border-[var(--theme-color)] opacity-70" />
          <span className="absolute bottom-0 left-1/2 h-2 w-14 -translate-x-1/2 border-b-2 border-[var(--theme-color)] opacity-70" />
        </div>
        <div
          className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10 bg-black shadow-[0_34px_120px_rgba(0,0,0,0.62),0_0_80px_rgba(var(--theme-shadow-rgb),0.08)] transition-shadow duration-500 ease-out group-hover:shadow-[0_34px_120px_rgba(0,0,0,0.62),0px_20px_50px_-20px_rgba(var(--theme-color-rgb),0.5)]"
        >
          <Image
            alt="Hacker mask identity layer"
            className="object-contain opacity-80 grayscale contrast-125 brightness-75"
            fill
            priority
            sizes="(min-width: 1024px) 30rem, (min-width: 640px) 23rem, 82vw"
            src="/images/mask.png"
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            animate={{ opacity: isRevealActive ? 1 : 0 }}
            style={{
              WebkitMaskImage: revealMask,
              maskImage: revealMask,
            }}
            transition={PREMIUM_TRANSITION}
          >
            <Image
              alt=""
              aria-hidden="true"
              className="object-contain"
              fill
              sizes="(min-width: 1024px) 30rem, (min-width: 640px) 23rem, 82vw"
              src="/images/real.png"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(5,5,5,0.42)),radial-gradient(circle_at_top,rgba(var(--theme-shadow-rgb),0.14),transparent_38%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(var(--theme-shadow-rgb),0.055)_1px,transparent_1px)] bg-[size:100%_6px] opacity-30 mix-blend-screen" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      className="relative z-10 min-h-screen overflow-hidden bg-transparent px-6 py-24 sm:px-10 lg:px-16"
      id="hero"
    >
      <FluidBackground />
      <motion.div
        className="relative z-10 mx-auto grid min-h-[calc(100vh-12rem)] w-full max-w-7xl items-center gap-14 transform-gpu will-change-transform lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.78fr)]"
        initial={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={PREMIUM_TRANSITION}
      >
        <div className="flex flex-col items-start gap-8 md:gap-9">
          <CipherHeadline />
          <TypewriterSubheadline />
          <div className="flex flex-col items-start gap-4">
            <MagneticButton />
            <SocialActions />
          </div>
        </div>
        <ProfilePortrait />
      </motion.div>
    </section>
  );
}
