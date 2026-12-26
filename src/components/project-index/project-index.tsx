"use client";

import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePageTransition } from "@/components/animations/page-transition";
import { ProjectCarousel } from "@/components/project-index/project-carousel";
import { ProjectImageCanvas } from "@/components/project-index/project-image-canvas";
import { ProjectList } from "@/components/project-index/project-list";
import { useOrientation } from "@/hooks/use-orientation";
import { useIndexNavigation } from "@/hooks/use-index-navigation";
import { cn } from "@/lib/cn";
import {
  compose,
  dotPose,
  mixPose,
  modulo,
  originAt,
  pitch,
  poseAt,
  wrapDelta,
  type Composition,
} from "@/lib/composition";
import type { Project } from "@/types";

/** The opening plays once per page load; coming back finds the strip in place. */
let introPlayed = false;

const HOVER_DELAY = 70;

/**
 * The landing page. React renders the elements once and handles text; a single
 * GSAP ticker owns every image, blending dots, column and row into one motion.
 */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  const count = projects.length;
  const orientation = useOrientation();
  const reduced = useReducedMotion() ?? false;
  const { navigate } = usePageTransition();

  const stage = useRef<HTMLElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const images = useRef<(HTMLAnchorElement | null)[]>([]);
  const composition = useRef<Composition | null>(null);
  /** 0 vertical, 1 horizontal. One value per image, so the switch can ripple. */
  const mixes = useRef(projects.map(() => ({ value: 0 })));
  const intro = useRef({ spread: 0, grow: 0, ink: 1 });
  const started = useRef(false);
  const dirty = useRef(true);
  const pendingOpen = useRef<number | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [revealed, setRevealed] = useState(false);
  const [pointed, setPointed] = useState(false);

  const getPitch = useCallback(
    () => (composition.current ? pitch(composition.current, orientation) : 280),
    [orientation],
  );

  const launch = useCallback(
    (index: number) => navigate(`/projects/${projects[index].slug}`),
    [navigate, projects],
  );

  const navigation = useIndexNavigation({
    count,
    orientation,
    stage,
    getPitch,
    onEnter: (index) => {
      pendingOpen.current = index;
    },
  });
  const { active, motion, wasDragged, goTo, restore, step, tick } = navigation;

  // One loop draws everything. It idles when nothing has changed.
  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const elements = images.current;
    const rest = { x: 0, y: 0, ready: false };

    const measure = () => {
      const next = compose(projects, {
        width: element.clientWidth,
        height: element.clientHeight,
      });
      composition.current = next;
      next.horizontal.forEach((size, index) => {
        const image = elements[index];
        if (!image) return;
        image.style.width = `${size.width}px`;
        image.style.height = `${size.height}px`;
      });
      dirty.current = true;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);

    const draw = (_time: number, deltaMs: number) => {
      const layout = composition.current;
      if (!layout || !started.current) return;
      const seconds = Math.min(deltaMs, 64) / 1000;
      const moved = tick(seconds, reduced);
      const { position } = motion.current;

      if (moved || dirty.current) {
        dirty.current = false;
        const { spread, grow, ink } = intro.current;
        elements.forEach((image, index) => {
          if (!image) return;
          const distance = wrapDelta(index - position, count);
          const slot = Math.round(position + distance);
          let pose = poseAt(layout, slot, position, mixes.current[index].value);
          if (grow < 1) pose = mixPose(dotPose(layout, distance, index, spread), pose, grow);

          const left = pose.x - pose.width / 2;
          const top = pose.y - pose.height / 2;
          const onScreen =
            left < layout.viewport.width &&
            top < layout.viewport.height &&
            left + pose.width > 0 &&
            top + pose.height > 0;
          image.style.visibility = onScreen ? "visible" : "hidden";
          if (!onScreen) return;
          image.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${pose.width / layout.horizontal[index].width})`;
          image.style.zIndex = String(Math.round(distance + count));
          const cover = image.lastElementChild as HTMLElement;
          cover.style.opacity = String(ink);
        });
      }

      const openIndex = pendingOpen.current;
      if (openIndex !== null) {
        const gap = Math.abs(wrapDelta(openIndex - position, count));
        if (gap < 0.04) {
          pendingOpen.current = null;
          launch(openIndex);
        }
      }

      // The marker rests on the centre and is picked up by the pointer over an image.
      const home = originAt(layout, mixes.current[modulo(Math.round(position), count)].value);
      const goal = pointer.current ?? home;
      const follow = reduced || !rest.ready ? 1 : 1 - Math.exp(-seconds * 13);
      rest.x += (goal.x - rest.x) * follow;
      rest.y += (goal.y - rest.y) * follow;
      rest.ready = true;
      if (marker.current) {
        marker.current.style.transform = `translate3d(${rest.x}px, ${rest.y}px, 0)`;
      }
    };
    gsap.ticker.add(draw);
    return () => {
      gsap.ticker.remove(draw);
      observer.disconnect();
    };
  }, [count, launch, motion, projects, reduced, tick]);

  // Opening: a dot, twelve dots, then the strip.
  useEffect(() => {
    let cancelled = false;
    let timeline: gsap.core.Timeline | undefined;
    const state = intro.current;
    const redraw = () => {
      dirty.current = true;
    };

    restore();

    if (reduced || introPlayed) {
      started.current = true;
      Object.assign(state, { spread: 1, grow: 1, ink: 0 });
      redraw();
      const text = setTimeout(() => setRevealed(true), reduced ? 0 : 500);
      return () => {
        clearTimeout(text);
        started.current = false;
      };
    }

    const begin = () => {
      if (cancelled) return;
      introPlayed = true;
      started.current = true;
      Object.assign(state, { spread: 0, grow: 0, ink: 1 });
      timeline = gsap
        .timeline({ onUpdate: redraw })
        .to(state, { spread: 1, duration: 0.85, ease: "expo.inOut" })
        .to(state, { ink: 0, duration: 0.4, ease: "none" }, "+=0.08")
        .to(state, { grow: 1, duration: 1.35, ease: "power3.inOut" }, "<")
        .call(() => setRevealed(true), undefined, "-=0.5");
    };

    // Nobody should have to sit through it: any input hurries it along.
    const hurry = () => timeline?.timeScale(3.5);
    const events = ["wheel", "pointerdown", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, hurry, { passive: true }));

    // Hold the first dot until the pictures it will turn into have loaded.
    const near = [0, 1, -1].map((offset) => images.current[modulo(motion.current.position + offset, count)]);
    Promise.race([
      Promise.all(near.map((link) => link?.querySelector("img")?.decode().catch(() => undefined))),
      new Promise((resolve) => setTimeout(resolve, 1800)),
    ]).then(begin);

    return () => {
      cancelled = true;
      timeline?.kill();
      started.current = false;
      events.forEach((name) => window.removeEventListener(name, hurry));
    };
  }, [count, motion, reduced, restore]);

  // The switch: images further down the strip leave first.
  useEffect(() => {
    const goal = orientation === "horizontal" ? 1 : 0;
    const values = mixes.current;
    if (!started.current || reduced) {
      values.forEach((mix) => {
        mix.value = goal;
      });
      dirty.current = true;
      return;
    }
    const { position } = motion.current;
    const tweens = values.map((mix, index) => {
      const distance = Math.max(-3, Math.min(3, wrapDelta(index - position, count)));
      return gsap.to(mix, {
        value: goal,
        duration: 1.15,
        delay: 0.12 + (3 - distance) * 0.022,
        ease: "power3.inOut",
        overwrite: true,
        onUpdate: () => {
          dirty.current = true;
        },
      });
    });
    return () => tweens.forEach((tween) => tween.kill());
  }, [count, motion, orientation, reduced]);

  useEffect(
    () => () => {
      clearTimeout(hoverTimer.current);
    },
    [],
  );

  const register = useCallback((index: number, element: HTMLAnchorElement | null) => {
    images.current[index] = element;
  }, []);

  const pointAtName = useCallback(
    (index: number | null) => {
      clearTimeout(hoverTimer.current);
      setPointed(index !== null);
      // A short dwell, so crossing the list does not send the strip spinning.
      if (index !== null) hoverTimer.current = setTimeout(() => goTo(index), HOVER_DELAY);
    },
    [goTo],
  );

  const pointAtImage = useCallback((index: number | null) => {
    setPointed(index !== null);
    if (index === null) pointer.current = null;
  }, []);

  const openFromList = useCallback(
    (index: number) => {
      clearTimeout(hoverTimer.current);
      goTo(index);
      pendingOpen.current = index;
    },
    [goTo],
  );

  const openFromImage = useCallback(
    (index: number) => {
      if (!wasDragged()) launch(index);
    },
    [launch, wasDragged],
  );

  return (
    <section
      ref={stage}
      aria-label="Project index"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const overImage = event.target instanceof Element && event.target.closest("[aria-hidden] a");
        pointer.current = overImage ? { x: event.clientX, y: event.clientY } : null;
      }}
      onPointerLeave={() => {
        pointer.current = null;
      }}
      className="relative h-svh touch-none overflow-hidden overscroll-none select-none"
    >
      <ProjectImageCanvas
        projects={projects}
        register={register}
        onPoint={pointAtImage}
        onOpen={openFromImage}
      />

      <div
        ref={marker}
        aria-hidden
        className={cn(
          "label pointer-events-none absolute top-0 left-0 z-10 transition-opacity duration-500",
          revealed ? "opacity-100" : "opacity-0",
        )}
      >
        <span
          className={cn(
            "absolute -top-1 -left-1 size-2 border border-ink bg-paper transition-transform duration-700 ease-swift",
            pointed && "rotate-[135deg] scale-110",
          )}
        />
        <span className="absolute -top-[0.8em] left-3 block overflow-hidden whitespace-nowrap">
          <span
            className={cn(
              "block bg-paper px-1 py-px transition-transform duration-500 ease-swift pointer-coarse:translate-y-0",
              pointed ? "translate-y-0" : "translate-y-[120%]",
            )}
          >
            Open project
          </span>
        </span>
      </div>

      <ProjectList
        projects={projects}
        active={active}
        orientation={orientation}
        revealed={revealed}
        onPoint={pointAtName}
        onFocus={goTo}
        onOpen={openFromList}
      />

      <ProjectCarousel
        project={projects[active]}
        total={count}
        revealed={revealed}
        onStep={step}
      />
    </section>
  );
}
