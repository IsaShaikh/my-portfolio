"use client";

import Image from "next/image";
import type { RefObject } from "react";
import { memo, useCallback, useRef, useState } from "react";
import { PORTFOLIO_DATA, type Project } from "@/config/data";
import ProjectModal from "@/components/projects/ProjectModal";

type Media = NonNullable<Project["media"]>[number];
const projects = PORTFOLIO_DATA.projects as unknown as Project[];

const cardLayouts: Record<string, string> = {
  justicemind: "md:col-span-4 md:row-span-2",
  gymcrm: "md:col-span-2 md:row-span-2",
  learnexa: "md:col-span-3",
  notable: "md:col-span-2 md:row-span-2",
  mathsheet: "md:col-span-2 md:row-span-2",
  voicemind: "md:col-span-2",
};

function MediaLayer({
  media,
  title,
  videoRef,
}: {
  media: Media;
  title: string;
  videoRef: RefObject<HTMLVideoElement | null>;
}) {
  const mediaClassName =
    "absolute inset-0 z-0 h-full w-full object-cover opacity-0 grayscale transition-all duration-700 ease-out group-hover:opacity-30";

  return (
    <>
      {media.type === "video" ? (
        <video
          ref={videoRef}
          className={mediaClassName}
          loop
          muted
          playsInline
          preload="none"
          src={media.url}
        />
      ) : (
        <Image
          alt={`${title} project preview`}
          className={mediaClassName}
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 42rem, (min-width: 768px) 50vw, 100vw"
          src={media.url}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[var(--theme-color)]/20 opacity-0 mix-blend-multiply transition-opacity duration-700 ease-out group-hover:opacity-100"
      />
    </>
  );
}

const TechTags = memo(function TechTags({ tech }: { tech: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tech.map((item) => (
        <span
          className="rounded border border-white/5 bg-white/[0.04] px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-zinc-300/80 backdrop-blur-sm transition-colors duration-300 group-hover:border-[rgba(var(--theme-shadow-rgb),0.25)] group-hover:text-[var(--theme-color)]"
          key={item}
        >
          {item}
        </span>
      ))}
    </div>
  );
});

function ViewProjectButton() {
  return (
    <span
      className="mt-auto inline-flex w-fit items-center justify-center rounded border border-white/10 bg-white/5 px-4 py-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-zinc-200 transition-all duration-300 group-hover:border-[var(--theme-color)] group-hover:text-[var(--theme-color)] group-hover:shadow-[0_0_15px_rgba(var(--theme-shadow-rgb),0.3)]"
    >
      View Project
    </span>
  );
}

const ProjectTile = memo(function ProjectTile({
  onSelect,
  project,
}: {
  onSelect: (project: Project) => void;
  project: Project;
}) {
  const media = project.media?.[0];
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVoiceMind = project.id === "voicemind";
  const isCenteredTextLayout = project.isTextLogoOnly === true || isVoiceMind;
  const playPreviewVideo = useCallback(() => {
    if (media?.type !== "video") {
      return;
    }

    void videoRef.current?.play();
  }, [media?.type]);

  const stopPreviewVideo = useCallback(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.pause();
    video.currentTime = 0;
  }, []);

  return (
    <article
      className={`group relative flex min-h-[18rem] cursor-pointer overflow-hidden rounded-lg border border-white/5 bg-zinc-950/40 p-6 backdrop-blur-sm transition-all duration-500 transform-gpu hover:border-[rgba(var(--theme-shadow-rgb),0.28)] hover:shadow-[0_0_30px_rgba(var(--theme-shadow-rgb),0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-color)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
        cardLayouts[project.id] ?? "md:col-span-2"
      } ${isCenteredTextLayout ? "items-center justify-center text-center" : ""}`}
      onClick={() => onSelect(project)}
      onMouseEnter={playPreviewVideo}
      onMouseLeave={stopPreviewVideo}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(project);
        }
      }}
      role="button"
      tabIndex={0}
    >
      {media ? (
        <MediaLayer media={media} title={project.title} videoRef={videoRef} />
      ) : null}

      <div
        className={`relative z-10 flex h-full min-h-[inherit] flex-col gap-5 ${
          isCenteredTextLayout ? "items-center justify-center" : "items-start"
        }`}
      >
        <div className={isCenteredTextLayout ? "max-w-md" : "max-w-xl"}>
          <p className="mb-3 bg-[image:var(--theme-gradient)] bg-clip-text font-mono text-xs uppercase tracking-[0.28em] text-transparent">
            {project.date}
          </p>
          <h3
            className={`tracking-normal text-zinc-50 ${
              isCenteredTextLayout
                ? "font-mono text-5xl font-black uppercase sm:text-6xl"
                : "text-3xl font-bold"
            }`}
          >
            {project.title}
          </h3>
        </div>

        {!isCenteredTextLayout ? (
          <p className="max-w-xl text-sm leading-7 text-zinc-300 sm:text-base">
            {project.description}
          </p>
        ) : null}

        <TechTags tech={project.tech} />
        {!isVoiceMind ? <ViewProjectButton /> : null}
      </div>
    </article>
  );
});

export function ProjectCardGrid() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      className="relative z-10 overflow-hidden bg-transparent px-6 py-28 text-zinc-100 sm:px-10 lg:px-16"
      id="projects"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(var(--theme-shadow-rgb),0.12),transparent_28%),radial-gradient(circle_at_15%_55%,rgba(var(--theme-shadow-rgb),0.08),transparent_30%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col gap-4 md:max-w-3xl">
          <span className="bg-[image:var(--theme-gradient)] bg-clip-text font-mono text-xs uppercase tracking-[0.32em] text-transparent">
            Project Matrix
          </span>
          <h2 className="text-4xl font-black tracking-normal text-zinc-50 sm:text-5xl">
            3D Project Showcase
          </h2>
          <p className="max-w-2xl text-base leading-8 text-zinc-400">
            A compact project surface tuned for media-rich previews, clean
            bento composition, and theme-synced interaction states.
          </p>
        </div>

        <div className="grid auto-rows-[18rem] grid-cols-1 gap-5 md:grid-cols-6">
          {projects.map((project) => (
            <ProjectTile
              key={project.id}
              onSelect={setSelectedProject}
              project={project}
            />
          ))}
        </div>
      </div>
      <ProjectModal
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </section>
  );
}

export default ProjectCardGrid;
