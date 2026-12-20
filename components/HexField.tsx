"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; vx: number; vy: number };

export function HexField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = usePathname();
  const show = path !== "/";

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stepX = 64;
    let stepY = 55;
    let frame = 0;
    let running = true;
    let lastScroll = -1;
    const mouse = { x: -9999, y: -9999 };
    let cells: { x: number; y: number }[] = [];
    const dots: Dot[] = Array.from({ length: 32 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
    }));

    const measure = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const radius = 36;
      stepX = radius * 1.78;
      stepY = radius * 1.54;
      cells = [];
      let row = 0;
      const pad = stepY * 2;
      for (let y = -radius - pad; y < height + radius + pad; y += stepY, row += 1) {
        const shift = row % 2 ? stepX / 2 : 0;
        for (let x = -stepX; x < width + radius; x += stepX) cells.push({ x: x + shift, y });
      }
    };

    const onMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const paint = (now: number) => {
      if (!running) return;
      frame = requestAnimationFrame(paint);
      const scroll = window.scrollY;
      if (scroll !== lastScroll) {
        lastScroll = scroll;
        document.documentElement.style.setProperty("--scroll", String(scroll));
      }
      const periodY = stepY * 2 || 1;
      const periodX = stepX || 1;
      const driftY = ((scroll * 0.34) % periodY + periodY) % periodY;
      const driftX = ((scroll * 0.1) % periodX + periodX) % periodX;
      const time = now * 0.00012;
      const dark = document.documentElement.dataset.theme === "dark";
      const ink = dark ? "186, 220, 242" : "30, 151, 234";
      const gold = dark ? "168, 214, 122" : "56, 169, 5";
      ctx.clearRect(0, 0, width, height);

      for (const cell of cells) {
        const x = cell.x - driftX;
        const y = cell.y - driftY;
        const wave = Math.sin(x * 0.008 + y * 0.01 + time * 5);
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / 240);
        const alpha = 0.018 + (wave + 1) * 0.012 + near * 0.08;
        const radius = 31 + near * 2;
        ctx.beginPath();
        for (let side = 0; side < 6; side += 1) {
          const angle = (Math.PI / 3) * side - Math.PI / 6;
          const px = x + Math.cos(angle) * radius;
          const py = y + Math.sin(angle) * radius;
          if (side === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(${wave > 0.2 || near > 0.35 ? gold : ink}, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (const dot of dots) {
        const px = dot.x * width;
        const py = dot.y * height;
        const dx = mouse.x - px;
        const dy = mouse.y - py;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 260) {
          dot.vx += (dx / dist) * 0.000012;
          dot.vy += (dy / dist) * 0.000012;
        }
        dot.x += dot.vx;
        dot.y += dot.vy;
        dot.vx *= 0.985;
        dot.vy *= 0.985;
        if (dot.x < 0) dot.x += 1;
        if (dot.x > 1) dot.x -= 1;
        if (dot.y < 0) dot.y += 1;
        if (dot.y > 1) dot.y -= 1;
        ctx.beginPath();
        ctx.arc(((dot.x * width - driftX) % (width + 20) + width) % width, ((dot.y * height - driftY) % (height + 20) + height) % height, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${gold}, ${dark ? 0.22 : 0.16})`;
        ctx.fill();
      }
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };
    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(paint);
    };
    const onHide = () => {
      if (document.hidden) stop();
      else start();
    };

    measure();
    frame = requestAnimationFrame(paint);
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onHide);

    return () => {
      stop();
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);

  return <canvas ref={ref} className={show ? "hex-field on" : "hex-field"} aria-hidden="true" />;
}
