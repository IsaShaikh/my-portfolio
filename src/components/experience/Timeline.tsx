"use client";

import { memo, useCallback, useMemo, useRef, useState } from "react";
import {
  motion,
  useAnimation,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { MotionValue } from "framer-motion";
import { PORTFOLIO_DATA } from "@/config/data";

type Experience = (typeof PORTFOLIO_DATA.experience)[number];

type FiberThreadProps = {
  progress: MotionValue<number>;
};

type ExperienceNodeProps = {
  experience: Experience;
  index: number;
  isActive: boolean;
  onActivate: (id: string) => void;
  onDeactivate: (id: string) => void;
};

const unfoldTransition = {
  type: "spring" as const,
  stiffness: 100,
  damping: 12,
  mass: 0.85,
};

function AnimatedBorder() {
  const borderControls = useAnimation();
  const glowControls = useAnimation();

  return (
    <>
      <motion.div
        aria-hidden="true"
        animate={glowControls}
        className="pointer-events-none absolute inset-0 rounded-lg shadow-[0_0_15px_rgba(var(--theme-shadow-rgb),0.15),inset_0_0_20px_rgba(var(--theme-shadow-rgb),0.05)] transform-gpu will-change-transform"
        initial={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />
      <motion.svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-[var(--theme-shadow-color)]"
        onViewportEnter={() => {
          void borderControls.start({ pathLength: 1 });
          void glowControls.start({ opacity: 1 });
        }}
        onViewportLeave={() => {
          void borderControls.start({ pathLength: 0 });
          void glowControls.start({ opacity: 0 });
        }}
        preserveAspectRatio="none"
        viewport={{ once: false, amount: 0.15 }}
      >
        <motion.rect
          animate={borderControls}
          fill="none"
          height="100%"
          initial={{ pathLength: 0 }}
          rx="8"
          stroke="currentColor"
          strokeWidth="1"
          transition={{ duration: 1.15, ease: "easeOut" }}
          vectorEffect="non-scaling-stroke"
          width="100%"
          x="0"
          y="0"
        />
      </motion.svg>
    </>
  );
}

function FiberThread({ progress }: FiberThreadProps) {
  const progressHeight = useTransform(progress, [0, 1], ["0%", "100%"]);
  const packetTop = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div
      aria-hidden="true"
      className="absolute left-0 top-0 h-full w-[2px] bg-zinc-800/80 text-[var(--theme-shadow-color)] md:left-1/2"
    >
      <motion.div
        className="absolute left-0 top-0 w-[2px] origin-top bg-current shadow-[0_0_10px_currentColor] transform-gpu will-change-transform"
        style={{ height: progressHeight }}
      />
      <motion.div
        className="absolute left-1/2 h-32 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(to_bottom,transparent,currentColor_48%,transparent)] opacity-80 shadow-[0_0_10px_currentColor] transform-gpu will-change-transform"
        style={{ top: packetTop }}
      />
      <motion.div
        className="absolute left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-current bg-current shadow-[0_0_10px_currentColor] transform-gpu will-change-transform"
        style={{ top: packetTop }}
      />
    </div>
  );
}

const TimelineDot = memo(function TimelineDot({ isActive }: { isActive: boolean }) {
  return (
    <motion.div
      className="relative col-start-1 flex h-14 w-14 items-center justify-center transform-gpu will-change-transform md:col-start-2 md:mx-auto"
      animate={
        isActive
          ? {
              scale: [1, 1.18, 1],
              transition: { duration: 1.15, repeat: Infinity, repeatDelay: 0.35 },
            }
          : { scale: 1 }
      }
    >
      <motion.span
        className="absolute inset-0 rounded-full border border-white/10 bg-black/70"
        animate={
          isActive
            ? {
                borderColor: "rgba(var(--theme-shadow-rgb), 0.72)",
                boxShadow: [
                  "0 0 18px rgba(var(--theme-shadow-rgb), 0.45)",
                  "0 0 48px rgba(var(--theme-shadow-rgb), 0.95)",
                  "0 0 18px rgba(var(--theme-shadow-rgb), 0.45)",
                ],
              }
            : {
                borderColor: "rgba(255, 255, 255, 0.1)",
                boxShadow: "0 0 0 rgba(52, 211, 153, 0)",
              }
        }
        transition={{ duration: 1.15, repeat: isActive ? Infinity : 0 }}
      />
      <motion.span
        className="relative h-3 w-3 rounded-full bg-zinc-600"
        animate={
          isActive
            ? {
                backgroundColor: "var(--theme-shadow-color)",
                boxShadow:
                  "0 0 18px rgba(var(--theme-shadow-rgb),1),0 0 42px rgba(var(--theme-shadow-rgb),0.9)",
              }
            : {
                backgroundColor: "rgb(82, 82, 91)",
                boxShadow: "0 0 0 rgba(var(--theme-shadow-rgb),0)",
              }
        }
      />
    </motion.div>
  );
});

const ExperienceNode = memo(function ExperienceNode({
  experience,
  index,
  isActive,
  onActivate,
  onDeactivate,
}: ExperienceNodeProps) {
  const isLeftAligned = index % 2 === 0;

  return (
    <motion.li
      className="relative grid min-h-[21rem] grid-cols-[3.5rem_1fr] items-center gap-5 transform-gpu will-change-transform md:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)]"
      onViewportEnter={() => onActivate(experience.id)}
      onViewportLeave={() => onDeactivate(experience.id)}
      viewport={{ once: false, amount: 0.15 }}
    >
      <TimelineDot isActive={isActive} />

      <div
        className={`col-start-2 md:col-span-1 ${
          isLeftAligned
            ? "md:col-start-1 md:row-start-1 md:justify-self-end md:text-right"
            : "md:col-start-3 md:justify-self-start"
        } [perspective:1100px]`}
      >
        <div className="group/card origin-top transform-gpu transition-all duration-500 ease-out will-change-transform hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98]">
          <motion.article
            className={`relative max-w-xl origin-top overflow-hidden rounded-lg border border-white/5 bg-zinc-950/40 p-7 text-zinc-100 backdrop-blur-md transition-shadow duration-500 ease-out transform-gpu will-change-transform [transform-style:preserve-3d] hover:shadow-[0_0_15px_rgba(var(--theme-shadow-rgb),0.15),inset_0_0_20px_rgba(var(--theme-shadow-rgb),0.05),inset_0_1px_0_rgba(255,255,255,0.06)] ${
              isActive
                ? "shadow-[0_0_15px_rgba(var(--theme-shadow-rgb),0.15),inset_0_0_20px_rgba(var(--theme-shadow-rgb),0.05),inset_0_1px_0_rgba(255,255,255,0.06)]"
                : "shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            }`}
            initial={{ opacity: 0, rotateX: 90, y: 34 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={unfoldTransition}
            viewport={{ once: false, amount: 0.15 }}
          >
            <AnimatedBorder />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(var(--theme-shadow-rgb),0.14),transparent_38%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_34%)] opacity-85" />
            <div className="pointer-events-none absolute inset-px rounded-[7px] border border-white/[0.035]" />
            <div className="relative">
              <div
                className={`mb-5 flex flex-col gap-2 ${
                  isLeftAligned ? "md:items-end" : "md:items-start"
                }`}
              >
                <span className="bg-[image:var(--theme-gradient)] bg-clip-text font-mono text-xs uppercase tracking-[0.28em] text-transparent [text-shadow:0_0_14px_rgba(var(--theme-shadow-rgb),0.7)]">
                  {experience.period}
                </span>
                <h3 className="text-2xl font-semibold tracking-normal text-zinc-50 [text-shadow:0_0_22px_rgba(255,255,255,0.18)]">
                  {experience.company}
                </h3>
                <p className="font-mono text-sm font-medium uppercase tracking-[0.16em] text-zinc-300/85 [text-shadow:0_0_18px_rgba(212,212,216,0.16)]">
                  {experience.role}
                </p>
              </div>
              <p className="text-sm leading-7 text-zinc-300 [text-shadow:0_0_18px_rgba(212,212,216,0.12)] sm:text-base">
                {experience.summary}
              </p>
              <div
                className={`mt-6 flex flex-wrap gap-2 ${
                  isLeftAligned ? "md:justify-end" : "md:justify-start"
                }`}
              >
                {experience.stack.map((item) => (
                  <span
                    className="rounded border border-white/5 bg-black/35 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--theme-color)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </motion.li>
  );
});

export default function Timeline() {
  const containerRef = useRef<HTMLElement>(null);
  const [activatedIds, setActivatedIds] = useState<string[]>([]);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 72%", "end 38%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.2,
  });

  const experiences = useMemo(() => PORTFOLIO_DATA.experience, []);

  const handleActivate = useCallback((id: string) => {
    setActivatedIds((currentIds) =>
      currentIds.includes(id) ? currentIds : [...currentIds, id],
    );
  }, []);

  const handleDeactivate = useCallback((id: string) => {
    setActivatedIds((currentIds) =>
      currentIds.filter((currentId) => currentId !== id),
    );
  }, []);

  return (
    <section
      className="relative z-10 overflow-hidden bg-transparent px-6 py-28 text-zinc-100 sm:px-10 lg:px-16"
      id="experience"
      ref={containerRef}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(var(--theme-shadow-rgb),0.12),transparent_28%),radial-gradient(circle_at_20%_70%,rgba(var(--theme-shadow-rgb),0.08),transparent_30%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-20 ml-20 max-w-3xl md:mx-auto md:text-center">
          <span className="bg-[image:var(--theme-gradient)] bg-clip-text font-mono text-xs uppercase tracking-[0.32em] text-transparent [text-shadow:0_0_14px_rgba(var(--theme-shadow-rgb),0.65)]">
            Fiber Optic Trace
          </span>
          <h2 className="mt-4 text-4xl font-black tracking-normal text-zinc-50 [text-shadow:0_0_30px_rgba(255,255,255,0.16)] sm:text-5xl">
            Experience Timeline
          </h2>
        </div>

        <div className="relative min-h-[90rem]">
          <FiberThread progress={progress} />
          <ol className="relative">
            {experiences.map((experience, index) => (
              <ExperienceNode
                experience={experience}
                index={index}
                isActive={activatedIds.includes(experience.id)}
                key={experience.id}
                onActivate={handleActivate}
                onDeactivate={handleDeactivate}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
