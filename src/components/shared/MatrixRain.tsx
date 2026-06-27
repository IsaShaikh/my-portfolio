"use client";

import { useEffect, useRef } from "react";
import { CYBERPUNK_PALETTE } from "@/components/shared/ThemeSwitcher";

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*\u30a2\u30a4\u30a6\u30a8\u30aa\u30ab\u30ad\u30af\u30b1\u30b3\u30b5\u30b7\u30b9\u30bb\u30bd\u30bf\u30c1\u30c4\u30c6\u30c8".split("");

const FONT_SIZE = 14;
const COLLISION_DISTANCE = 50;
const FALL_SPEED_MIN = 2.4;
const FALL_SPEED_MAX = 5.2;
const PARTICLE_COUNT = 5;
const PARTICLE_FRICTION = 0.82;
const PARTICLE_LIFE_MIN = 14;
const PARTICLE_LIFE_MAX = 18;

type Drop = {
  speed: number;
  x: number;
  y: number;
};

type Particle = {
  initialLife: number;
  life: number;
  rotation: number;
  size: number;
  vx: number;
  vy: number;
  x: number;
  y: number;
};

type MousePosition = {
  x: number;
  y: number;
};

type MatrixTheme = {
  color: string;
  isCyberpunk: boolean;
};

function randomCharacter() {
  return chars[Math.floor(Math.random() * chars.length)];
}

function randomCyberpunkColor() {
  return CYBERPUNK_PALETTE[
    Math.floor(Math.random() * CYBERPUNK_PALETTE.length)
  ];
}

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function readMatrixTheme(): MatrixTheme {
  const root = document.documentElement;
  const computedStyle = window.getComputedStyle(root);
  const color = computedStyle.getPropertyValue("--theme-color").trim();

  return {
    color,
    isCyberpunk: root.dataset.theme === "cyberpunk",
  };
}

function themeDrawColor(theme: MatrixTheme) {
  return theme.isCyberpunk ? randomCyberpunkColor() : theme.color;
}

function createDrop(columnIndex: number, canvasHeight: number): Drop {
  return {
    speed: randomBetween(FALL_SPEED_MIN, FALL_SPEED_MAX),
    x: columnIndex * FONT_SIZE,
    y: randomBetween(-canvasHeight, 0),
  };
}

function resetDrop(drop: Drop, canvasHeight: number) {
  drop.speed = randomBetween(FALL_SPEED_MIN, FALL_SPEED_MAX);
  drop.y = randomBetween(-canvasHeight * 0.25, -FONT_SIZE);
}

function spawnParticles(particles: Particle[], x: number, y: number) {
  for (let index = 0; index < PARTICLE_COUNT; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const velocity = randomBetween(0.9, 3.2);
    const life = randomBetween(PARTICLE_LIFE_MIN, PARTICLE_LIFE_MAX);

    particles.push({
      initialLife: life,
      life,
      rotation: Math.random() * Math.PI,
      size: randomBetween(3.5, 7),
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      x,
      y,
    });
  }
}

export default function MatrixRain() {
  const animationFrameRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropsRef = useRef<Drop[]>([]);
  const isRunningRef = useRef(false);
  const mouseRef = useRef<MousePosition>({ x: -9999, y: -9999 });
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    const activeCanvas = canvas;
    const activeContext = context;

    function resizeCanvas() {
      activeCanvas.width = window.innerWidth;
      activeCanvas.height = window.innerHeight;

      const columns = Math.ceil(activeCanvas.width / FONT_SIZE);
      dropsRef.current = Array.from({ length: columns }, (_, index) =>
        createDrop(index, activeCanvas.height),
      );
    }

    function handleMouseMove(event: MouseEvent) {
      mouseRef.current = {
        x: event.clientX,
        y: event.clientY,
      };
    }

    function handleMouseLeave() {
      mouseRef.current = {
        x: -9999,
        y: -9999,
      };
    }

    function drawDrops(theme: MatrixTheme) {
      const mouse = mouseRef.current;

      activeContext.font = "14px monospace";
      activeContext.fillStyle = theme.color;
      activeContext.shadowBlur = 0;

      dropsRef.current.forEach((drop) => {
        drop.y += drop.speed;

        const characterCenterX = drop.x + FONT_SIZE * 0.5;
        const characterCenterY = drop.y + FONT_SIZE * 0.5;
        const distanceX = characterCenterX - mouse.x;
        const distanceY = characterCenterY - mouse.y;
        const distance = Math.sqrt(
          distanceX * distanceX + distanceY * distanceY,
        );

        if (distance < COLLISION_DISTANCE) {
          spawnParticles(particlesRef.current, characterCenterX, characterCenterY);
          resetDrop(drop, activeCanvas.height);
          return;
        }

        const text = randomCharacter();

        activeContext.fillStyle = themeDrawColor(theme);
        activeContext.fillText(text, drop.x, drop.y);

        if (drop.y > activeCanvas.height + FONT_SIZE) {
          resetDrop(drop, activeCanvas.height);
        }
      });

      activeContext.shadowBlur = 0;
    }

    function drawParticles(theme: MatrixTheme) {
      const particles = particlesRef.current;

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];

        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.03;
        particle.vx *= PARTICLE_FRICTION;
        particle.vy *= PARTICLE_FRICTION;
        particle.life -= 1;

        if (particle.life <= 0) {
          particles.splice(index, 1);
          continue;
        }

        const alpha = particle.life / particle.initialLife;
        const sparkSize = particle.size * alpha;
        const color = themeDrawColor(theme);

        activeContext.globalAlpha = alpha;
        activeContext.strokeStyle = color;
        activeContext.lineWidth = Math.max(1, alpha * 1.5);
        activeContext.beginPath();
        activeContext.moveTo(
          particle.x - Math.cos(particle.rotation) * sparkSize,
          particle.y - Math.sin(particle.rotation) * sparkSize,
        );
        activeContext.lineTo(
          particle.x + Math.cos(particle.rotation) * sparkSize,
          particle.y + Math.sin(particle.rotation) * sparkSize,
        );
        activeContext.moveTo(
          particle.x - Math.cos(particle.rotation + Math.PI / 2) * sparkSize,
          particle.y - Math.sin(particle.rotation + Math.PI / 2) * sparkSize,
        );
        activeContext.lineTo(
          particle.x + Math.cos(particle.rotation + Math.PI / 2) * sparkSize,
          particle.y + Math.sin(particle.rotation + Math.PI / 2) * sparkSize,
        );
        activeContext.stroke();
      }

      activeContext.globalAlpha = 1;
      activeContext.lineWidth = 1;
    }

    function draw() {
      const theme = readMatrixTheme();

      activeContext.fillStyle = "rgba(5, 5, 5, 0.1)";
      activeContext.fillRect(0, 0, activeCanvas.width, activeCanvas.height);

      drawDrops(theme);
      drawParticles(theme);

      if (isRunningRef.current) {
        animationFrameRef.current = window.requestAnimationFrame(draw);
      }
    }

    function startAnimation() {
      if (isRunningRef.current) {
        return;
      }

      isRunningRef.current = true;
      animationFrameRef.current = window.requestAnimationFrame(draw);
    }

    function stopAnimation() {
      isRunningRef.current = false;

      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleMouseLeave);

    const heroElement = document.getElementById("hero");
    const observer = heroElement
      ? new IntersectionObserver(
          ([entry]) => {
            if (entry?.isIntersecting) {
              startAnimation();
            } else {
              stopAnimation();
            }
          },
          { threshold: 0.01 },
        )
      : null;

    if (heroElement && observer) {
      observer.observe(heroElement);
      const bounds = heroElement.getBoundingClientRect();
      const isInitiallyVisible =
        bounds.bottom > 0 && bounds.top < window.innerHeight;

      if (isInitiallyVisible) {
        startAnimation();
      }
    } else {
      startAnimation();
    }

    return () => {
      stopAnimation();
      observer?.disconnect();

      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-auto"
      style={{ zIndex: -1, background: "#050505" }}
    />
  );
}
