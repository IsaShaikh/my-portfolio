"use client";

import Image from "next/image";
import type { MouseEvent as ReactMouseEvent } from "react";
import { useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GitBranch,
  Network,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import type { MotionStyle } from "framer-motion";
import type { Link, Media, Project } from "@/config/data";

type ProjectModalProps = {
  onClose: () => void;
  project: Project | null;
};

type MagneticLinkProps = {
  href: string;
  icon: LucideIcon;
  label: string;
};

function ProjectMedia({
  className,
  media,
  title,
}: {
  className: string;
  media: Media;
  title: string;
}) {
  if (media.type === "video") {
    return (
      <video
        autoPlay
        className={className}
        loop
        muted
        playsInline
        preload="metadata"
        src={media.url}
      />
    );
  }

  return (
    <Image
      alt={`${title} project media`}
      className={className}
      fill
      loading="lazy"
      sizes="(min-width: 1024px) 58rem, 100vw"
      src={media.url}
    />
  );
}

function MediaViewer({ project }: { project: Project }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const mediaItems = project.media ?? [];
  const activeMedia = mediaItems[activeIndex];
  const hasMultipleMedia = mediaItems.length > 1;
  const isMobile = project.aspectRatio === "mobile";

  function showPrevious(event: ReactMouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? mediaItems.length - 1 : currentIndex - 1,
    );
  }

  function showNext(event: ReactMouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    setActiveIndex((currentIndex) => (currentIndex + 1) % mediaItems.length);
  }

  if (!activeMedia) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-lg border border-white/5 bg-zinc-950/70 p-8 text-center">
        <div>
          <p className="bg-[image:var(--theme-gradient)] bg-clip-text font-mono text-5xl font-black uppercase text-transparent">
            {project.title}
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
            text-only project
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-visible ${
        isMobile ? "mx-auto aspect-[9/16] w-full max-w-sm" : "aspect-video w-full"
      }`}
    >
      <ProjectMedia
        className="absolute inset-0 z-0 h-full w-full scale-110 rounded-lg object-contain opacity-40 blur-3xl"
        media={activeMedia}
        title={project.title}
      />
      <div className="relative z-10 h-full w-full overflow-hidden rounded-lg border border-white/10 bg-black/70 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
        <ProjectMedia
          className="relative z-10 h-full w-full rounded-lg object-contain"
          media={activeMedia}
          title={project.title}
        />
      </div>

      {hasMultipleMedia ? (
        <>
          <button
            aria-label="Previous media"
            className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/55 text-zinc-200 backdrop-blur-md transition-colors hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
            onClick={showPrevious}
            type="button"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button
            aria-label="Next media"
            className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/55 text-zinc-200 backdrop-blur-md transition-colors hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
            onClick={showNext}
            type="button"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </>
      ) : null}
    </div>
  );
}

function linkIcon(type: Link["type"]) {
  return type === "github" ? GitBranch : Network;
}

function MagneticLink({ href, icon: Icon, label }: MagneticLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(80);
  const glowY = useMotionValue(24);
  const x = useSpring(rawX, { stiffness: 150, damping: 15 });
  const y = useSpring(rawY, { stiffness: 150, damping: 15 });
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX}px ${glowY}px, rgba(var(--theme-shadow-rgb),0.26), transparent 62%)`;
  const style = useMemo<MotionStyle>(() => ({ x, y }), [x, y]);

  function handleMouseMove(event: ReactMouseEvent<HTMLAnchorElement>) {
    const bounds = linkRef.current?.getBoundingClientRect();

    if (!bounds) {
      return;
    }

    const pointerX = event.clientX - bounds.left;
    const pointerY = event.clientY - bounds.top;

    rawX.set((pointerX - bounds.width / 2) * 0.14);
    rawY.set((pointerY - bounds.height / 2) * 0.2);
    glowX.set(pointerX);
    glowY.set(pointerY);
  }

  function handleMouseLeave() {
    const bounds = linkRef.current?.getBoundingClientRect();

    rawX.set(0);
    rawY.set(0);
    glowX.set(bounds ? bounds.width / 2 : 80);
    glowY.set(bounds ? bounds.height / 2 : 24);
  }

  return (
    <motion.a
      ref={linkRef}
      className="group relative inline-flex h-12 items-center justify-center gap-3 overflow-hidden rounded-md border border-[var(--theme-color)]/60 bg-white/5 px-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-zinc-100 backdrop-blur-md transition-colors transform-gpu will-change-transform hover:text-[var(--theme-color)] hover:shadow-[0_0_18px_rgba(var(--theme-shadow-rgb),0.24)]"
      href={href}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      rel="noreferrer"
      style={style}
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
        className="relative z-10 h-4 w-4 text-[var(--theme-color)]"
        strokeWidth={1.8}
      />
      <span className="relative z-10">{label}</span>
      <ExternalLink
        aria-hidden="true"
        className="relative z-10 h-3.5 w-3.5 opacity-60"
        strokeWidth={1.8}
      />
    </motion.a>
  );
}

export default function ProjectModal({ onClose, project }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/90 p-4 backdrop-blur-xl transform-gpu sm:p-6"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onClick={onClose}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <motion.div
            className="relative grid w-full max-w-6xl gap-8 rounded-xl border border-white/10 bg-zinc-950/70 p-5 shadow-[0_40px_140px_rgba(0,0,0,0.72)] backdrop-blur-2xl transform-gpu will-change-transform md:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] md:p-7"
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            onClick={(event) => event.stopPropagation()}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 22 }}
          >
            <button
              aria-label="Close project modal"
              className="absolute right-4 top-4 z-30 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-black/45 text-zinc-300 backdrop-blur-md transition-colors hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
              onClick={onClose}
              type="button"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>

            <div className="min-w-0 pr-0 md:pr-2">
              <MediaViewer key={project.id} project={project} />
            </div>

            <aside className="relative z-10 flex min-w-0 flex-col gap-6 pt-10 md:pt-2">
              <div>
                <p className="mb-3 bg-[image:var(--theme-gradient)] bg-clip-text font-mono text-xs uppercase tracking-[0.28em] text-transparent">
                  {project.date}
                </p>
                <h3 className="text-4xl font-black tracking-normal text-zinc-50">
                  {project.title}
                </h3>
              </div>

              <p className="text-sm leading-7 text-zinc-300 sm:text-base">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    className="rounded border border-white/5 bg-white/[0.04] px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--theme-color)]"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>

              {project.links?.length ? (
                <div className="mt-auto flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <MagneticLink
                      href={link.url}
                      icon={linkIcon(link.type)}
                      key={`${link.type}-${link.url}`}
                      label={link.type}
                    />
                  ))}
                </div>
              ) : null}
            </aside>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
