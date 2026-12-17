'use client';

import { useEffect, useRef } from 'react';
import { evaluateScenario, varyState } from '@/data/demoScenarios';
import type { DemoScenarioDef, DemoState } from '@/types/content';

interface Particle {
  h: number;
  x: number;
  z: number;
  v: number;
  n: number;
  ok: boolean | null;
}

interface Star {
  x: number;
  y: number;
  r: number;
  a: number;
}

interface HeroFlowCanvasProps {
  scenario: DemoScenarioDef;
  state: DemoState;
  passRate: number;
  flowLabel: string;
  passLabel: string;
  rejectLabel: string;
}

export function HeroFlowCanvas({
  scenario,
  state,
  passRate,
  flowLabel,
  passLabel,
  rejectLabel,
}: HeroFlowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const liveRef = useRef<{ scenario: DemoScenarioDef; state: DemoState }>({
    scenario,
    state,
  });
  const stillPaintRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    liveRef.current = { scenario, state };
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      stillPaintRef.current?.();
    }
  }, [scenario, state]);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const cx = cv.getContext('2d');
    if (!cx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cw = 0;
    let ch = 0;
    let parts: Particle[] = [];
    let stars: Star[] = [];
    let raf = 0;
    let last = 0;
    let vis = false;

    const gateX = () => cw * 0.5;
    const y0 = (h: number, x: number) => 8 + h * (ch - 44) + (x / cw) * 22;
    const py = (h: number, x: number, ok: boolean | null) => {
      const y = y0(h, x);
      if (ok !== false || x < gateX()) return y;
      const t = Math.min(1, (x - gateX()) / Math.min(460, cw * 0.5));
      return y + (ch + 14 - y) * t * t * (3 - 2 * t);
    };

    const spawn = (x: number): Particle => {
      const z = Math.random();
      return {
        h: Math.random(),
        x,
        z,
        v: 90 + z * 130,
        n: (70 + z * 110) * Math.min(1, cw / 700 + 0.3),
        ok: null,
      };
    };

    const judge = (p: Particle) => {
      if (p.ok === null && p.x >= gateX()) {
        const live = liveRef.current;
        p.ok = evaluateScenario(
          live.scenario,
          varyState(live.scenario, live.state)
        );
      }
    };

    const dot = (x: number, y: number, r: number, fill: string) => {
      cx.fillStyle = fill;
      cx.beginPath();
      cx.arc(x, y, r, 0, 7);
      cx.fill();
    };

    function paint() {
      if (!cx) return;
      cx.clearRect(0, 0, cw, ch);
      const g = gateX();

      for (const s of stars) {
        dot(s.x * cw, s.y * ch, s.r, `rgba(255,255,255,${s.a})`);
      }

      cx.lineCap = 'butt';
      for (const p of parts) {
        const c =
          p.ok === null
            ? '232,238,234'
            : p.ok
            ? '99,219,166'
            : '255,143,125';
        const o = 0.3 + p.z * 0.4;
        const steps = 14;
        for (let i = 0; i < steps; i += 1) {
          const a = p.x - (p.n * i) / steps;
          const b = p.x - (p.n * (i + 1)) / steps;
          const k = 1 - i / steps;
          cx.lineWidth = 0.4 + k * (0.8 + p.z * 0.7);
          cx.strokeStyle = `rgba(${c},${o * k * k})`;
          cx.beginPath();
          cx.moveTo(a, py(p.h, a, p.ok));
          cx.lineTo(b, py(p.h, b, p.ok));
          cx.stroke();
        }
        const y = py(p.h, p.x, p.ok);
        dot(p.x, y, 3 + p.z * 1.5, `rgba(${c},${o * 0.22})`);
        dot(p.x, y, 0.9 + p.z * 0.6, `rgba(${c},${Math.min(1, o + 0.2)})`);
      }

      const l = cx.createLinearGradient(0, 0, 0, ch);
      l.addColorStop(0, '#dfc49200');
      l.addColorStop(0.5, '#dfc49299');
      l.addColorStop(1, '#dfc49200');
      cx.fillStyle = l;
      cx.fillRect(g - 0.75, 0, 1.5, ch);
    }

    function still() {
      parts.forEach((p) => {
        p.ok = null;
        judge(p);
      });
      paint();
    }
    stillPaintRef.current = still;

    function tick(t: number) {
      raf = 0;
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      for (let i = 0; i < parts.length; i += 1) {
        const p = parts[i];
        p.x += p.v * dt;
        judge(p);
        if (
          p.x - p.n > cw ||
          (p.ok === false && py(p.h, p.x - p.n, false) > ch + 6)
        ) {
          parts[i] = spawn(-Math.random() * 160);
        }
      }
      paint();
      if (vis && !reduce.matches) {
        raf = requestAnimationFrame(tick);
      }
    }

    function fit() {
      if (!cv || !cx) return;
      cw = cv.clientWidth;
      ch = cv.clientHeight;
      if (!cw) return;
      const r = Math.min(2, window.devicePixelRatio || 1);
      cv.width = cw * r;
      cv.height = ch * r;
      cx.setTransform(r, 0, 0, r, 0, 0);
      stars = Array.from({ length: Math.round(cw / 22) }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.4 + Math.random() * 0.5,
        a: 0.08 + Math.random() * 0.2,
      }));
      parts = Array.from(
        { length: Math.max(10, Math.round(cw / 48)) },
        () => spawn(Math.random() * cw)
      );
      still();
    }

    const cro = new ResizeObserver(fit);
    cro.observe(cv);
    const cio = new IntersectionObserver((entries) => {
      vis = Boolean(entries.at(-1)?.isIntersecting);
      if (vis && !raf && !reduce.matches) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    cio.observe(cv);

    return () => {
      cro.disconnect();
      cio.disconnect();
      vis = false;
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="flow">
      <div className="w">
        <span>{flowLabel}</span>
        <div>
          <span className="p">
            <span>{passLabel}</span> <b id="pp">{passRate}%</b>
          </span>
          <span className="r">
            <span>{rejectLabel}</span> <b id="pr">{100 - passRate}%</b>
          </span>
        </div>
      </div>
      <canvas ref={canvasRef} id="cv" aria-hidden="true" />
    </div>
  );
}
