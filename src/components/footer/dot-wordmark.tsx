"use client";

import { useEffect, useRef } from "react";

// Giant dotted wordmark. The text is drawn once off screen and sampled into a grid of dots.
// Dots near the pointer are pushed away and turn green, then ease back. It only animates while
// something is moving, does nothing off screen, and stays still for reduced motion.
export function DotWordmark({ text = "SLB TECHNOLOGIES" }: { text?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    type Dot = { x: number; y: number; ox: number; oy: number; vx: number; vy: number };
    let dots: Dot[] = [];
    let w = 0, h = 0, dpr = 1, gap = 7, radius = 1.6;
    const mouse = { x: -9999, y: -9999, on: false };
    let raf = 0, visible = true;

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = Math.round(w * 0.12);
      canvas.style.height = `${h}px`;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gap = w < 700 ? 4 : w < 1200 ? 6 : 7;
      radius = gap * 0.24;
      const off = document.createElement("canvas");
      off.width = w; off.height = h;
      const o = off.getContext("2d")!;
      let size = h * 1.05;
      o.font = `700 ${size}px ${getComputedStyle(document.body).fontFamily}`;
      const measured = o.measureText(text).width;
      size = size * Math.min(1, (w * 0.995) / measured);
      o.font = `700 ${size}px ${getComputedStyle(document.body).fontFamily}`;
      o.textBaseline = "middle";
      o.textAlign = "center";
      o.fillStyle = "#000";
      o.fillText(text, w / 2, h / 2 + size * 0.04);
      const data = o.getImageData(0, 0, w, h).data;
      dots = [];
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          if (data[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 128) dots.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
        }
      }
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const R = Math.max(60, w * 0.05);
      let moving = false;
      for (const d of dots) {
        if (!reduce && mouse.on) {
          const dx = d.x - mouse.x, dy = d.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < R && dist > 0.01) {
            const f = (1 - dist / R) * 2.2;
            d.vx += (dx / dist) * f; d.vy += (dy / dist) * f;
          }
        }
        d.vx += (d.ox - d.x) * 0.08; d.vy += (d.oy - d.y) * 0.08;
        d.vx *= 0.78; d.vy *= 0.78;
        d.x += d.vx; d.y += d.vy;
        const off = Math.abs(d.x - d.ox) + Math.abs(d.y - d.oy);
        if (off > 0.05 || Math.abs(d.vx) + Math.abs(d.vy) > 0.05) moving = true;
        ctx.fillStyle = off > 1.2 ? "#10b46d" : "#c4cac6";
        ctx.beginPath(); ctx.arc(d.x, d.y, radius, 0, Math.PI * 2); ctx.fill();
      }
      if (mouse.on && !reduce) {
        ctx.strokeStyle = "#121614"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 26, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#121614";
        ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2); ctx.fill();
      }
      raf = visible && (moving || mouse.on) ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => { if (!raf && visible) raf = requestAnimationFrame(draw); };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true;
      kick();
    };
    const onLeave = () => { mouse.on = false; mouse.x = mouse.y = -9999; kick(); };

    build(); draw();
    const ro = new ResizeObserver(() => { build(); kick(); draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
    io.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  return <canvas ref={ref} aria-label={text} role="img" className="block w-full cursor-none touch-pan-y" />;
}
