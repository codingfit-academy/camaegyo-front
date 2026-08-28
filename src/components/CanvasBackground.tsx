"use client";

import { useEffect, useRef } from "react";

import styles from "./CanvasBackground.module.css";

export type CanvasMode = "particles" | "smoke" | "rays" | "blobs";

/** globals.css 의 브릭레드/베이지/골드 토큰과 맞춘 캔버스 전용 팔레트 */
const RGB = {
  beige: [251, 248, 242] as const,
  beigeDeep: [221, 201, 163] as const,
  brick: [74, 31, 22] as const,
  brickMid: [124, 53, 39] as const,
  brickLight: [178, 90, 63] as const,
  gold: [185, 154, 91] as const,
};

function rgba([r, g, b]: readonly [number, number, number], a: number) {
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

export default function CanvasBackground({ mode }: { mode: CanvasMode }) {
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

    let draw: (t: number) => void;

    if (mode === "particles") {
      // 성당 창으로 스며드는 빛 속 먼지 — 골드/브릭 입자가 천천히 떠오른다.
      type P = { x: number; y: number; r: number; speed: number; sway: number; swaySpeed: number; alpha: number; color: readonly [number, number, number] };
      const spawn = (): P => ({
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

      draw = () => {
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
    } else if (mode === "smoke") {
      // 향로에서 피어오르는 연기 — 가늘고 많은 연기 결이 위로 흩어진다.
      type W = { x: number; y: number; r: number; speed: number; drift: number; phase: number; alpha: number; life: number; maxLife: number };
      const spawn = (): W => ({
        x: rand(0, width),
        y: height + rand(0, 200),
        r: rand(60, 160),
        speed: rand(0.12, 0.32),
        drift: rand(-0.25, 0.25),
        phase: rand(0, Math.PI * 2),
        alpha: rand(0.05, 0.12),
        life: 0,
        maxLife: rand(600, 1200),
      });
      const wisps = Array.from({ length: 18 }, spawn);

      draw = () => {
        ctx!.clearRect(0, 0, width, height);
        for (const w of wisps) {
          w.y -= w.speed;
          w.phase += 0.006;
          w.x += Math.sin(w.phase) * w.drift;
          w.life += 1;
          const fade = 1 - w.life / w.maxLife;
          if (w.life > w.maxLife || w.y < -w.r) {
            Object.assign(w, spawn());
            continue;
          }
          const grad = ctx!.createRadialGradient(w.x, w.y, 0, w.x, w.y, w.r);
          grad.addColorStop(0, rgba(RGB.beigeDeep, w.alpha * Math.max(fade, 0)));
          grad.addColorStop(1, rgba(RGB.beigeDeep, 0));
          ctx!.fillStyle = grad;
          ctx!.beginPath();
          ctx!.arc(w.x, w.y, w.r, 0, Math.PI * 2);
          ctx!.fill();
        }
      };
    } else if (mode === "rays") {
      // 스테인드글라스를 통과하는 빛줄기 — 대각선 광선이 느리게 스친다.
      type R = { angle: number; baseX: number; speed: number; width: number; phase: number };
      const rays: R[] = Array.from({ length: 4 }, (_, i) => ({
        angle: -0.35,
        baseX: (i + 0.5) * (1 / 4),
        speed: rand(0.05, 0.09),
        width: rand(90, 170),
        phase: rand(0, Math.PI * 2),
      }));

      draw = (t: number) => {
        ctx!.clearRect(0, 0, width, height);
        const diag = Math.hypot(width, height);
        for (const r of rays) {
          const sway = Math.sin(t * 0.00006 + r.phase) * width * 0.06;
          const cx = r.baseX * width + sway;
          const alpha = 0.05 + Math.abs(Math.sin(t * 0.00008 + r.phase)) * 0.06;
          ctx!.save();
          ctx!.translate(cx, height * 0.5);
          ctx!.rotate(r.angle);
          const grad = ctx!.createLinearGradient(0, -diag / 2, 0, diag / 2);
          grad.addColorStop(0, rgba(RGB.gold, 0));
          grad.addColorStop(0.5, rgba(RGB.gold, alpha));
          grad.addColorStop(1, rgba(RGB.gold, 0));
          ctx!.fillStyle = grad;
          ctx!.fillRect(-r.width / 2, -diag / 2, r.width, diag);
          ctx!.restore();
        }
      };
    } else {
      // 메쉬 그라디언트 블롭 — 크고 부드러운 색 덩어리가 천천히 떠다닌다.
      type B = { x: number; y: number; r: number; color: readonly [number, number, number]; phaseX: number; phaseY: number; speedX: number; speedY: number; ampX: number; ampY: number; alpha: number };
      const colors = [RGB.brickLight, RGB.gold, RGB.beigeDeep];
      const blobs: B[] = Array.from({ length: 3 }, (_, i) => ({
        x: rand(0.2, 0.8) * width,
        y: rand(0.2, 0.8) * height,
        r: rand(260, 420),
        color: colors[i % colors.length],
        phaseX: rand(0, Math.PI * 2),
        phaseY: rand(0, Math.PI * 2),
        speedX: rand(0.00012, 0.00022),
        speedY: rand(0.00014, 0.00024),
        ampX: rand(0.12, 0.22) * width,
        ampY: rand(0.12, 0.22) * height,
        alpha: 0.14,
      }));

      draw = (t: number) => {
        ctx!.clearRect(0, 0, width, height);
        for (const b of blobs) {
          const x = b.x + Math.sin(t * b.speedX + b.phaseX) * b.ampX;
          const y = b.y + Math.cos(t * b.speedY + b.phaseY) * b.ampY;
          const grad = ctx!.createRadialGradient(x, y, 0, x, y, b.r);
          grad.addColorStop(0, rgba(b.color, b.alpha));
          grad.addColorStop(1, rgba(b.color, 0));
          ctx!.fillStyle = grad;
          ctx!.beginPath();
          ctx!.arc(x, y, b.r, 0, Math.PI * 2);
          ctx!.fill();
        }
      };
    }

    if (reduceMotion) {
      draw(0);
    } else {
      const loop = (t: number) => {
        draw(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
