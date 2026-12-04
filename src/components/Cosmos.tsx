import { useEffect, useRef } from "react";
import { prefersReducedMotion, type Theme } from "../hooks";

type Star = { x: number; y: number; r: number; a: number; s: number; p: number };

/*
  Constellations for stargazing mode. Each star is placed inside its own box (0 to 1),
  and the box sits on the screen at x, y with width w and height h (also 0 to 1).
*/
type Constellation = {
  name: string;
  box: { x: number; y: number; w: number; h: number };
  stars: [number, number][];
  lines: [number, number][];
};

const CONSTELLATIONS: Constellation[] = [
  {
    name: "Orion",
    box: { x: 0.08, y: 0.16, w: 0.16, h: 0.42 },
    stars: [[0.45, 0.02], [0.22, 0.16], [0.68, 0.2], [0.38, 0.5], [0.47, 0.48], [0.56, 0.46], [0.28, 0.92], [0.74, 0.86]],
    lines: [[0, 1], [0, 2], [1, 3], [2, 5], [3, 4], [4, 5], [3, 6], [5, 7]],
  },
  {
    name: "Southern Cross",
    box: { x: 0.74, y: 0.56, w: 0.09, h: 0.24 },
    stars: [[0.5, 0], [0.5, 1], [0.05, 0.45], [0.9, 0.38], [0.66, 0.62]],
    lines: [[0, 1], [2, 3]],
  },
  {
    name: "Big Dipper",
    box: { x: 0.56, y: 0.1, w: 0.24, h: 0.16 },
    stars: [[0, 0.3], [0.17, 0.22], [0.32, 0.3], [0.47, 0.42], [0.53, 0.78], [0.84, 0.86], [0.9, 0.48]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
  },
  {
    name: "Cassiopeia",
    box: { x: 0.3, y: 0.7, w: 0.15, h: 0.12 },
    stars: [[0, 0.15], [0.25, 0.85], [0.5, 0.4], [0.75, 0.95], [1, 0.25]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
];

function drawConstellations(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, dark: boolean) {
  const line = dark ? "rgba(110, 231, 255, 0.35)" : "rgba(0, 119, 182, 0.35)";
  const star = dark ? "255, 255, 255" : "20, 24, 40";
  const label = dark ? "rgba(243, 243, 247, 0.75)" : "rgba(10, 11, 18, 0.7)";
  ctx.font = "600 12px 'JetBrains Mono', monospace";
  for (const c of CONSTELLATIONS) {
    const pts = c.stars.map(([sx, sy]) => [(c.box.x + sx * c.box.w) * w, (c.box.y + sy * c.box.h) * h]);
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (const [a, b] of c.lines) {
      ctx.moveTo(pts[a][0], pts[a][1]);
      ctx.lineTo(pts[b][0], pts[b][1]);
    }
    ctx.stroke();
    pts.forEach(([x, y], i) => {
      const glow = 0.75 + 0.25 * Math.sin(t * 0.002 + i);
      ctx.beginPath();
      ctx.fillStyle = `rgba(${star}, ${glow})`;
      ctx.arc(x, y, 2.6, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = label;
    ctx.fillText(c.name.toUpperCase(), (c.box.x + c.box.w * 0.5) * w - c.name.length * 3.8, (c.box.y + c.box.h) * h + 26);
  }
}

/** Fixed background: twinkling starfield, shooting stars and parallax planets. */
export default function Cosmos({ theme, stargazing }: { theme: Theme; stargazing: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  // starfield
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = prefersReducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];
    let raf = 0;
    let shoot: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    const color = theme === "dark" ? "255,255,255" : "20,24,40";
    const accent = theme === "dark" ? "110,231,255" : "0,119,182";

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / (theme === "dark" ? 5200 : 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.2,
        a: Math.random() * 0.7 + 0.15,
        s: Math.random() * 0.02 + 0.004,
        p: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (t: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (const st of stars) {
        const tw = reduce ? 1 : 0.55 + 0.45 * Math.sin(t * st.s * 0.06 + st.p);
        ctx.beginPath();
        ctx.fillStyle = `rgba(${color},${(st.a * tw * (theme === "dark" ? 1 : 0.45)).toFixed(3)})`;
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (stargazing) drawConstellations(ctx, w, h, t, theme === "dark");
      if (!reduce) {
        if (!shoot && Math.random() < 0.0035) {
          shoot = { x: Math.random() * w * 0.7 + w * 0.2, y: Math.random() * h * 0.35, vx: -7, vy: 3.2, life: 1 };
        }
        if (shoot) {
          const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 14, shoot.y - shoot.vy * 14);
          g.addColorStop(0, `rgba(${accent},${shoot.life})`);
          g.addColorStop(1, `rgba(${accent},0)`);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shoot.x, shoot.y);
          ctx.lineTo(shoot.x - shoot.vx * 14, shoot.y - shoot.vy * 14);
          ctx.stroke();
          shoot.x += shoot.vx;
          shoot.y += shoot.vy;
          shoot.life -= 0.012;
          if (shoot.life <= 0) shoot = null;
        }
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [theme, stargazing]);

  // parallax planets
  useEffect(() => {
    const layer = layerRef.current!;
    if (prefersReducedMotion()) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      layer.style.setProperty("--px", cx.toFixed(4));
      layer.style.setProperty("--py", cy.toFixed(4));
      layer.style.setProperty("--sy", String(Math.min(window.scrollY, 4000)));
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="cosmos" aria-hidden>
      <div className="nebula nebula_a" />
      <div className="nebula nebula_b" />
      <canvas ref={canvasRef} />
      <div className="planets" ref={layerRef}>
        <div className="planet_wrap w1">
          <div className="planet p_sun">
            <span className="ring" />
          </div>
        </div>
        <div className="planet_wrap w2">
          <div className="planet p_ice" />
        </div>
        <div className="planet_wrap w3">
          <div className="planet p_violet">
            <span className="ring ring_thin" />
          </div>
        </div>
        <div className="planet_wrap w4">
          <div className="planet p_moon" />
        </div>
        <div className="planet_wrap w5">
          <div className="planet p_terra" />
        </div>
      </div>
    </div>
  );
}
