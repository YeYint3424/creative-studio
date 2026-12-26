"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Orientation } from "@/hooks/use-orientation";
import { modulo, wrapDelta } from "@/lib/composition";

const KEY = "index-active";
const WHEEL_IDLE = 130;
/** Longest wheel travel needed for one project, so big images never feel heavy. */
const WHEEL_PITCH = 280;
const DRAG_THRESHOLD = 6;

interface Options {
  count: number;
  orientation: Orientation;
  stage: React.RefObject<HTMLElement | null>;
  /** Pixels between neighbours in the current orientation. */
  getPitch: () => number;
  onEnter: (index: number) => void;
}

/**
 * Turns wheel, keys, drag and direct jumps into one looping position.
 * `position` is unbounded and fractional: 13 is project 1 on the second lap.
 */
export function useIndexNavigation({ count, orientation, stage, getPitch, onEnter }: Options) {
  const motion = useRef({ position: 0, target: 0, dragging: false });
  const suppressClick = useRef(false);
  const [active, setActive] = useState(0);
  const latest = useRef({ orientation, getPitch, onEnter });

  useEffect(() => {
    latest.current = { orientation, getPitch, onEnter };
  });

  const step = useCallback((by: number) => {
    motion.current.target = Math.round(motion.current.target) + by;
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const from = Math.round(motion.current.target);
      motion.current.target = from + wrapDelta(index - modulo(from, count), count);
    },
    [count],
  );

  /** Start where the visitor left off. */
  const restore = useCallback(() => {
    let index = 0;
    try {
      index = Number(sessionStorage.getItem(KEY)) || 0;
    } catch {
      // No storage: start at the first project.
    }
    index = modulo(Math.floor(index), count);
    motion.current.position = index;
    motion.current.target = index;
    setActive(index);
  }, [count]);

  /** Advance the easing by one frame. Returns true while something is moving. */
  const tick = useCallback(
    (seconds: number, instant: boolean) => {
      const state = motion.current;
      const gap = state.target - state.position;
      if (gap === 0) return false;
      const rate = state.dragging ? 24 : 7.5;
      state.position =
        instant || Math.abs(gap) < 0.0006
          ? state.target
          : state.position + gap * (1 - Math.exp(-seconds * rate));
      const next = modulo(Math.round(state.position), count);
      setActive((previous) => {
        if (previous !== next) {
          try {
            sessionStorage.setItem(KEY, String(next));
          } catch {
            // Not essential.
          }
        }
        return next;
      });
      return true;
    },
    [count],
  );

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const state = motion.current;
    let idle: ReturnType<typeof setTimeout> | undefined;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return; // pinch zoom belongs to the browser
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 24 : event.deltaMode === 2 ? window.innerHeight : 1;
      const delta =
        (Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX) * unit;
      if (delta === 0) return;
      state.target += delta / Math.min(WHEEL_PITCH, latest.current.getPitch());
      clearTimeout(idle);
      // Settle on a project, leaning the way the wheel was going.
      idle = setTimeout(() => {
        state.target = Math.round(state.target + Math.sign(delta) * 0.28);
      }, WHEEL_IDLE);
    };

    let pointer: { id: number; start: number; from: number; last: number; time: number; speed: number } | null =
      null;
    const along = (event: PointerEvent) =>
      latest.current.orientation === "vertical" ? event.clientY : event.clientX;

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0 || !event.isPrimary) return;
      suppressClick.current = false;
      clearTimeout(idle);
      pointer = {
        id: event.pointerId,
        start: along(event),
        from: state.target,
        last: along(event),
        time: event.timeStamp,
        speed: 0,
      };
    };
    const onMove = (event: PointerEvent) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      const now = along(event);
      if (!state.dragging) {
        if (Math.abs(now - pointer.start) < DRAG_THRESHOLD) return;
        state.dragging = true;
        suppressClick.current = true;
        element.setPointerCapture(event.pointerId);
      }
      const elapsed = Math.max(1, event.timeStamp - pointer.time);
      pointer.speed = (now - pointer.last) / elapsed;
      pointer.last = now;
      pointer.time = event.timeStamp;
      state.target = pointer.from - (now - pointer.start) / latest.current.getPitch();
    };
    const onUp = (event: PointerEvent) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      if (state.dragging) {
        const held = event.timeStamp - pointer.time > 90;
        const flick = held ? 0 : (-pointer.speed * 190) / latest.current.getPitch();
        state.target = Math.round(state.target + Math.max(-3, Math.min(3, flick)));
      }
      state.dragging = false;
      pointer = null;
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (document.querySelector("dialog[open]")) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select")) return;
      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight":
        case "PageDown":
          step(1);
          break;
        case "ArrowUp":
        case "ArrowLeft":
        case "PageUp":
          step(-1);
          break;
        case "Home":
          goTo(0);
          break;
        case "End":
          goTo(count - 1);
          break;
        case "Enter":
          if (target?.closest("a, button")) return;
          latest.current.onEnter(modulo(Math.round(state.target), count));
          break;
        default:
          return;
      }
      event.preventDefault();
    };

    element.addEventListener("wheel", onWheel, { passive: false });
    element.addEventListener("pointerdown", onDown);
    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerup", onUp);
    element.addEventListener("pointercancel", onUp);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(idle);
      element.removeEventListener("wheel", onWheel);
      element.removeEventListener("pointerdown", onDown);
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerup", onUp);
      element.removeEventListener("pointercancel", onUp);
      window.removeEventListener("keydown", onKey);
    };
  }, [count, goTo, stage, step]);

  /** True when the click that just fired was really the end of a drag. */
  const wasDragged = useCallback(() => suppressClick.current, []);

  return useMemo(
    () => ({ active, motion, wasDragged, step, goTo, restore, tick }),
    [active, wasDragged, step, goTo, restore, tick],
  );
}
