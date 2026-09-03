"use client";

import { useEffect, useRef } from "react";

import styles from "./CanvasBackground.module.css";

/** globals.css 의 브릭레드/골드 토큰과 맞춘 캔버스 전용 팔레트 */
const RGB = {
  brickLight: [178, 90, 63] as const,
  gold: [185, 154, 91] as const,
};

function rgba([r, g, b]: readonly [number, number, number], a: number) {
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/** 성당 창으로 스며드는 빛 속 먼지 — 골드/브릭 입자가 천천히 떠오르는 사이트 전체 배경 */
export default function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let raf = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const rand = (min: number, max: number) => Math.random() * (max - min) + min;

    type Particle = {
      x: number;
      y: number;
      r: number;
      speed: number;
      sway: number;
      swaySpeed: number;
      alpha: number;
      color: readonly [number, number, number];
    };

    const spawn = (): Particle => ({
      x: rand(0, width),
      y: rand(0, height),
      r: rand(0.6, 2.4),
      speed: rand(0.06, 0.26),
      sway: rand(0, Math.PI * 2),
      swaySpeed: rand(0.003, 0.012),
      alpha: rand(0.12, 0.4),
      color: Math.random() > 0.45 ? RGB.gold : RGB.brickLight,
    });
    const particles = Array.from({ length: 70 }, spawn);

    const draw = () => {
      ctx!.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y -= p.speed;
        p.sway += p.swaySpeed;
        p.x += Math.sin(p.sway) * 0.25;
        if (p.y < -10) {
          Object.assign(p, spawn(), { y: height + 10 });
        }
        ctx!.beginPath();
        ctx!.fillStyle = rgba(p.color, p.alpha);
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();
      }
    };

    if (reduceMotion) {
      draw();
    } else {
      const loop = () => {
        draw();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
