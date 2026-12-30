"use client";

import { useEffect, useRef } from "react";
import {
  KEPT, TILE, TOTAL, type Shape,
  courseNarrow, courseWide, emailShape, frameTall, frameWide, grain, keptIndex, nameShape, queries, remaining,
} from "@/lib/tiles";

/**
 * Draws the 204 tiles on one fixed 2D canvas and moves them between the
 * elements marked `data-tiles`. Those elements are ordinary layout boxes, so
 * the page decides where every shape goes and this only follows.
 *
 * Without JavaScript, or with reduced motion, nothing here runs and each box
 * keeps its own still SVG of the same tiles.
 */
type Anchor = { el: HTMLElement; kind: string; color: number[]; hot: number[] };

const clamp = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function shapeFor(kind: string, wide: boolean, narrowScreen: boolean): Shape {
  if (kind === "name") return nameShape;
  if (kind === "frame") return wide ? frameWide : frameTall;
  if (kind === "queries") return queries;
  if (kind === "course") return narrowScreen ? courseNarrow : courseWide;
  return emailShape;
}

export function TileField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const heat = new Float32Array(TOTAL);
    const pointer = { x: -9999, y: -9999 };
    let anchors: Anchor[] = [];
    let held: HTMLElement[] = [];
    let stages: HTMLElement[] = [];
    let cut: HTMLElement | null = null;
    let count: HTMLElement | null = null;
    let vw = 0;
    let vh = 0;
    let frame = 0;
    let started = 0;

    /** 0..1 through a tall section whose content is sticky; or through the view. */
    function through(section: HTMLElement) {
      const r = section.getBoundingClientRect();
      const spare = r.height - vh;
      return spare > vh * 0.25 ? clamp(-r.top / spare) : clamp((vh * 0.35 - r.top) / (r.height * 0.75));
    }

    function draw(now: number) {
      frame = 0;
      ctx!.clearRect(0, 0, vw, vh);

      for (const section of held) {
        const p = through(section);
        for (const img of section.querySelectorAll<HTMLElement>("[data-pan]")) {
          const room = img.offsetHeight - (img.parentElement?.offsetHeight ?? 0);
          img.style.transform = `translate3d(0,${-Math.max(0, room) * ease(p)}px,0)`;
        }
      }

      const shapes = anchors.map((a, k) => {
        const r = a.el.getBoundingClientRect();
        const shape = shapeFor(a.kind, r.width > r.height, vw < 700);
        return {
          ...a, r, shape,
          pitch: r.width / shape.cols,
          // Tiles set off when a shape enters the window and are home by its middle.
          // The query grid sits low in a held section, so it follows the section.
          t:
            k === 0 ? 1
            : a.kind === "queries" && cut?.hasAttribute("data-fits") ? clamp((vh - cut.getBoundingClientRect().top) / (vh * 0.9))
            : clamp((vh * 0.98 - r.top) / (vh * 0.5)),
        };
      });
      const grid = shapes.find((s) => s.kind === "queries");
      const drop = !cut || !grid ? 0
        : cut.hasAttribute("data-fits") ? clamp((through(cut) - 0.12) / 0.66)
        // Not held: the tiles fall while the grid crosses the middle of the window.
        : clamp((vh * 0.42 - grid.r.top) / (vh * 0.42));
      const wave = clamp((now - started) / 1500);
      let left = TOTAL;
      let alive = wave < 1;

      for (let i = 0; i < TOTAL; i++) {
        const g = grain(i + 500);
        const place = keptIndex[i];
        let x = 0, y = 0, size = 0, c = shapes[0].color, hot = shapes[0].hot, gone = false;

        for (let k = 0; k < shapes.length; k++) {
          const s = shapes[k];
          if (s.t === 0) break;
          const few = s.kind === "course" || s.kind === "email";
          if (few && place < 0) break;
          const cell = s.shape.cells[few ? place : i];
          let tx = s.r.left + cell[0] * s.pitch;
          let ty = s.r.top + cell[1] * s.pitch;
          if (s.kind === "queries" && drop > 0) {
            if (place < 0) {
              // The queries that are no longer made fall out of the page.
              const f = clamp((drop - g * 0.55) / 0.4);
              ty += f * f * vh * 1.3;
              tx += (grain(i) - 0.5) * f * s.pitch * 3;
              if (f > 0.02) left--;
              if (f >= 1) gone = true;
            } else {
              const f = ease(clamp((drop - 0.55 - g * 0.12) / 0.33));
              const to = remaining.cells[place];
              tx = mix(tx, s.r.left + to[0] * s.pitch, f);
              ty = mix(ty, s.r.top + to[1] * s.pitch, f);
            }
          }
          if (k === 0) {
            x = tx; y = ty; size = s.pitch;
            continue;
          }
          const t = ease(clamp(s.t * 1.45 - g * 0.45));
          x = mix(x, tx, t);
          y = mix(y, ty, t);
          size = mix(size, s.pitch, t);
          c = c.map((v, n) => mix(v, s.color[n], t));
          hot = s.hot;
        }
        if (gone || y > vh + size || y < -size) {
          heat[i] = 0;
          continue;
        }

        let w = size * TILE;
        const dx = x + w / 2 - pointer.x;
        const dy = y + w / 2 - pointer.y;
        const far = Math.hypot(dx, dy);
        const reach = Math.max(70, Math.min(150, size * 3.4));
        let want = far < reach ? 1 - far / reach : 0;
        if (wave < 1) {
          // On arrival one ripple crosses the name; the name itself never hides.
          const at = mix(-0.15, 1.15, wave) * vw;
          want = Math.max(want, 1 - Math.abs(x - at) / (vw * 0.12));
        }
        heat[i] = Math.max(heat[i] * 0.93, clamp(want));
        const h = heat[i];
        if (h > 0.01) alive = true;
        else heat[i] = 0;

        const push = far < reach && far > 1 ? (h * size * 0.32) / far : 0;
        const shrink = w * h * 0.3;
        w -= shrink;
        // Glazed tiles are never quite the same colour twice.
        const glaze = (grain(i + 90) - 0.5) * 16;
        const [r, gr, b] = c.map((v, n) => Math.round(mix(v + glaze, hot[n], h)));
        ctx!.fillStyle = `rgb(${r},${gr},${b})`;
        ctx!.fillRect(x + shrink / 2 + dx * push, y + shrink / 2 + dy * push, w, w);
      }

      if (count) {
        const text = String(drop >= 1 ? KEPT : left);
        if (count.textContent !== text) count.textContent = text;
      }
      if (alive) ask();
    }

    function ask() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function measure() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      vw = root.clientWidth;
      vh = window.innerHeight;
      canvas!.width = Math.round(vw * ratio);
      canvas!.height = Math.round(vh * ratio);
      canvas!.style.width = `${vw}px`;
      canvas!.style.height = `${vh}px`;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Only a stage that fits under the bar may be held; a taller one scrolls
      // normally, so its lower part can always be reached.
      const bar = document.querySelector<HTMLElement>(".bar")?.offsetHeight ?? 0;
      for (const stage of stages) {
        stage.parentElement!.toggleAttribute("data-fits", stage.offsetHeight <= vh - bar + 1);
      }
      ask();
    }

    function move(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      ask();
    }
    function leave() {
      pointer.x = pointer.y = -9999;
      ask();
    }

    function lift(e: PointerEvent) {
      if (e.pointerType !== "mouse") leave();
    }

    let stop: (() => void) | undefined;
    function start() {
      anchors = [...document.querySelectorAll<HTMLElement>("[data-tiles]")].map((el) => ({
        el,
        kind: el.dataset.tiles!,
        color: rgb(el.dataset.color!),
        hot: rgb(el.dataset.hot!),
      }));
      held = [...document.querySelectorAll<HTMLElement>("[data-hold]")];
      stages = [...document.querySelectorAll<HTMLElement>("[data-stage]")];
      cut = document.querySelector("[data-cut]");
      count = document.querySelector("[data-count]");
      started = performance.now() + 250;
      root.dataset.moving = "";
      const size = new ResizeObserver(measure);
      size.observe(document.body);
      window.addEventListener("resize", measure);
      window.addEventListener("scroll", ask, { passive: true });
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerup", lift);
      document.addEventListener("pointerleave", leave);
      measure();
      stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        size.disconnect();
        window.removeEventListener("resize", measure);
        window.removeEventListener("scroll", ask);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", lift);
        document.removeEventListener("pointerleave", leave);
        delete root.dataset.moving;
        stages.forEach((s) => s.parentElement!.removeAttribute("data-fits"));
        ctx!.clearRect(0, 0, vw, vh);
        held.forEach((s) => s.querySelectorAll<HTMLElement>("[data-pan]").forEach((i) => (i.style.transform = "")));
        if (count) count.textContent = String(KEPT);
        stop = undefined;
      };
    }
    function choose() {
      stop?.();
      if (!still.matches) start();
    }
    choose();
    still.addEventListener("change", choose);
    return () => {
      still.removeEventListener("change", choose);
      stop?.();
    };
  }, []);

  return <canvas ref={ref} className="tile-field" aria-hidden="true" />;
}
