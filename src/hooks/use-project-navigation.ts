"use client";

import { useMotionValue } from "framer-motion";
import { useEffect, useRef } from "react";

/** Wheel travel, in pixels, from the end of one project to the start of the next. */
const RANGE = 1000;
const MAX_STEP = 140;
/** Presses of an arrow key that add up to a full pull. */
const KEY_STEP = 0.34;
/** Wheel events further apart than this are separate gestures. */
const GESTURE_GAP = 160;
/** This many equal steps in a row can only be a wheel being turned, not momentum fading. */
const STEADY = 3;
/** Let the line be seen full before the page goes. */
const HOLD = 180;

interface Options {
  onNext: () => void;
  onPrevious: () => void;
  /** True while a transition is running. */
  isBusy: () => boolean;
}

/**
 * Scrolling past either end of a project.
 * Returns `pull`: 0 at rest, 1 when the next project is due, -1 for the previous.
 * It stays where the visitor leaves it, and scrolling back undoes it.
 */
export function useProjectNavigation({ onNext, onPrevious, isBusy }: Options) {
  const pull = useMotionValue(0);
  const latest = useRef({ onNext, onPrevious, isBusy });

  useEffect(() => {
    latest.current = { onNext, onPrevious, isBusy };
  });

  useEffect(() => {
    let leaving: ReturnType<typeof setTimeout> | undefined;

    const room = () => {
      const root = document.documentElement;
      return {
        top: window.scrollY <= 0,
        bottom: window.scrollY >= root.scrollHeight - root.clientHeight - 1,
      };
    };
    const blocked = () =>
      leaving !== undefined ||
      latest.current.isBusy() ||
      document.querySelector("dialog[open]") !== null;

    const leave = () => {
      const forward = pull.get() > 0;
      leaving = setTimeout(() => {
        if (forward) latest.current.onNext();
        else latest.current.onPrevious();
        // If the page never comes, let go of this one.
        leaving = setTimeout(() => {
          leaving = undefined;
          pull.set(0);
        }, 6000);
      }, HOLD);
    };

    /** Move the pull if we are at an end. Returns true when it used the input. */
    const push = (amount: number) => {
      const current = pull.get();
      const { top, bottom } = room();
      const forward = current > 0 || (current === 0 && amount > 0 && bottom);
      const backward = current < 0 || (current === 0 && amount < 0 && top);
      if (!forward && !backward) return false;
      const next = forward
        ? Math.min(1, Math.max(0, current + amount))
        : Math.max(-1, Math.min(0, current + amount));
      pull.set(next);
      if (Math.abs(next) === 1) leave();
      return true;
    };

    // Reaching the end on momentum must not count as asking for the next project.
    let coasting = true;
    let lastTime = -Infinity;
    let lastSize = 0;
    let steady = 0;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.defaultPrevented) return;
      const target = event.target instanceof Element ? event.target : null;
      const rail = target?.closest<HTMLElement>("[data-rail]");
      if (rail && rail.scrollHeight > rail.clientHeight + 1) return;
      if (blocked()) {
        event.preventDefault();
        return;
      }

      const unit = event.deltaMode === 1 ? 24 : event.deltaMode === 2 ? window.innerHeight : 1;
      const delta = event.deltaY * unit;
      const size = Math.abs(delta);
      const fresh = event.timeStamp - lastTime > GESTURE_GAP;
      const harder = size > lastSize * 1.3 + 4;
      steady = size >= 20 && size === lastSize ? steady + 1 : 0;
      lastTime = event.timeStamp;
      lastSize = size;

      const { top, bottom } = room();
      const atEnd = pull.get() !== 0 || (delta > 0 && bottom) || (delta < 0 && top);
      if (!atEnd) {
        coasting = true;
        steady = 0;
        return;
      }
      if (fresh || harder || steady >= STEADY) coasting = false;
      if (coasting) return;
      const step = Math.max(-MAX_STEP, Math.min(MAX_STEP, delta));
      if (push(step / RANGE)) event.preventDefault();
    };

    let finger: { from: number } | null = null;
    const onTouchStart = (event: TouchEvent) => {
      const { top, bottom } = room();
      finger = top || bottom ? { from: event.touches[0].clientY } : { from: NaN };
    };
    const onTouchMove = (event: TouchEvent) => {
      if (!finger || event.touches.length > 1 || blocked()) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("[data-rail]")) return;
      const now = event.touches[0].clientY;
      const { top, bottom } = room();
      if (!top && !bottom) {
        finger.from = NaN;
        pull.set(0);
        return;
      }
      if (Number.isNaN(finger.from)) finger.from = now; // arrived mid-swipe: count from here
      const drag = (finger.from - now) / (window.innerHeight * 0.38);
      if (drag > 0 && bottom) pull.set(Math.min(1, drag));
      else if (drag < 0 && top) pull.set(Math.max(-1, drag));
      else pull.set(0);
    };
    // On touch the decision is made on release, so it can still be undone.
    const onTouchEnd = () => {
      finger = null;
      if (blocked()) return;
      if (Math.abs(pull.get()) === 1) leave();
      else pull.set(0);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || blocked()) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select")) return;
      const space = event.key === " " && !target?.closest("a, button");
      const down = ["ArrowDown", "PageDown", "End"].includes(event.key) || (space && !event.shiftKey);
      const up = ["ArrowUp", "PageUp", "Home"].includes(event.key) || (space && event.shiftKey);
      if (!down && !up) return;
      if (event.repeat) {
        if (pull.get() !== 0) event.preventDefault();
        return;
      }
      if (push(down ? KEY_STEP : -KEY_STEP)) event.preventDefault();
    };

    // Moving away by any other means (scrollbar, thumbnails) cancels the pull.
    const onScroll = () => {
      if (leaving !== undefined) return;
      const { top, bottom } = room();
      if ((pull.get() > 0 && !bottom) || (pull.get() < 0 && !top)) pull.set(0);
    };

    // Otherwise pulling down at the top would refresh the page on phones.
    const root = document.documentElement;
    const overscroll = root.style.overscrollBehaviorY;
    root.style.overscrollBehaviorY = "none";

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("touchcancel", onTouchEnd);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(leaving);
      root.style.overscrollBehaviorY = overscroll;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pull]);

  return pull;
}
