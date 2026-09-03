"use client";

import { useEffect, useRef } from "react";

import styles from "./CursorTrail.module.css";

const GOLD = [185, 154, 91] as const;
const BRICK = [178, 90, 63] as const;

type Star = {
  x: number;
  y: number;
  r: number;
  life: number;
  maxLife: number;
  drift: number;
  spin: number;
  color: readonly [number, number, number];
};

/** 마우스를 따라다니는 스티커 + 궤적에 흩날리는 작은 별빛 */
export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stickerRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // 정밀 포인터(마우스)가 있는 기기에서만 활성화 — 터치 기기에서는 의미가 없다
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const canvas = canvasRef.current;
    const sticker = stickerRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !sticker) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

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

    let mouseX = -100;
    let mouseY = -100;
    let stickerX = -100;
    let stickerY = -100;
    let visible = false;
    let lastSpawn = 0;
    const stars: Star[] = [];

    const rand = (min: number, max: number) => Math.random() * (max - min) + min;

    function spawnStar(x: number, y: number) {
      stars.push({
        x: x + rand(-12, 12),
        y: y + rand(-12, 12),
        r: rand(1.4, 3.6),
        life: 0,
        maxLife: rand(400, 750),
        drift: rand(-0.35, 0.35),
        spin: rand(0, Math.PI * 2),
        color: Math.random() > 0.5 ? GOLD : BRICK,
      });
      if (stars.length > 90) stars.shift();
    }

    function drawStar(x: number, y: number, r: number, rot: number, color: readonly [number, number, number], alpha: number) {
      ctx!.save();
      ctx!.translate(x, y);
      ctx!.rotate(rot);
      ctx!.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (Math.PI / 2) * i;
        const outerX = Math.cos(angle) * r;
        const outerY = Math.sin(angle) * r;
        const innerAngle = angle + Math.PI / 4;
        const innerX = Math.cos(innerAngle) * (r * 0.35);
        const innerY = Math.sin(innerAngle) * (r * 0.35);
        if (i === 0) ctx!.moveTo(outerX, outerY);
        else ctx!.lineTo(outerX, outerY);
        ctx!.lineTo(innerX, innerY);
      }
      ctx!.closePath();
      ctx!.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
      ctx!.fill();
      ctx!.restore();
    }

    function onMouseMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
    }
    function onMouseLeave() {
      visible = false;
    }

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    const STICKER_OFFSET = 14; // 커서 정중앙이 아니라 오른쪽 아래로 살짝 띄워서 따라오게 한다
    const STICKER_SIZE = 42;
    const STICKER_HALF = STICKER_SIZE / 2;

    let raf = 0;
    function loop(t: number) {
      stickerX += (mouseX - stickerX) * 0.22;
      stickerY += (mouseY - stickerY) * 0.22;
      sticker!.style.transform = `translate(${stickerX + STICKER_OFFSET}px, ${stickerY + STICKER_OFFSET}px)`;
      sticker!.style.opacity = visible ? "1" : "0";

      // 별빛은 커서 추적점이 아니라 스티커 이미지의 실제 중심에서 뿜어져 나와야 자연스럽게 이어진다
      const stickerCenterX = stickerX + STICKER_OFFSET + STICKER_HALF;
      const stickerCenterY = stickerY + STICKER_OFFSET + STICKER_HALF;

      const dist = Math.hypot(mouseX - stickerX, mouseY - stickerY);
      if (visible && !reduceMotion && dist > 1 && t - lastSpawn > 35) {
        spawnStar(stickerCenterX, stickerCenterY);
        lastSpawn = t;
      }

      ctx!.clearRect(0, 0, width, height);
      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.life += 16;
        if (s.life >= s.maxLife) {
          stars.splice(i, 1);
          continue;
        }
        s.y -= 0.3;
        s.x += s.drift;
        const alpha = 1 - s.life / s.maxLife;
        drawStar(s.x, s.y, s.r * (0.4 + alpha * 0.6), s.spin + s.life * 0.002, s.color, alpha * 0.9);
      }

      raf = requestAnimationFrame(loop);
    }

    if (!reduceMotion) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element -- 매 프레임 transform 을 직접 갱신하는 장식용 커서라 next/image 불필요 */}
      <img ref={stickerRef} src="/mouse-sticker.png" alt="" className={styles.sticker} aria-hidden="true" draggable={false} />
    </>
  );
}
