"use client";

import { MotionConfig, animate, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import {
  Component,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { freeze } from "@/lib/freeze";

type Direction = 1 | -1;

interface TransitionApi {
  /** Change route. Ignored while another change is under way. */
  navigate: (href: string, options?: { direction?: Direction }) => void;
  isBusy: () => boolean;
}

const TransitionContext = createContext<TransitionApi>({ navigate: () => {}, isBusy: () => false });
export const usePageTransition = () => useContext(TransitionContext);

const DURATION = 1.25;
const EASE = [0.76, 0, 0.24, 1] as const;
/** If a page has not arrived by now, let the visitor try something else. */
const GIVE_UP = 6000;

/**
 * One transition for the whole site: the page you leave sinks back into black
 * while the next one is drawn over it like a sheet. `chrome` stays put.
 */
export function PageTransition({
  chrome,
  children,
}: {
  chrome: React.ReactNode;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const backdrop = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLElement>(null);
  const busy = useRef(false);
  const direction = useRef<Direction>(1);
  const stop = useRef<() => void>(undefined);
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  const navigate = useCallback<TransitionApi["navigate"]>(
    (href, options) => {
      if (busy.current) return;
      if (href === pathname) {
        window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
        return;
      }
      busy.current = true;
      direction.current = options?.direction ?? 1;
      timeout.current = setTimeout(() => {
        busy.current = false;
      }, GIVE_UP);
      router.push(href);
    },
    [pathname, reduced, router],
  );

  /** Runs in the same frame the new page is mounted, before anything is painted. */
  const reveal = useCallback(
    (ghost: HTMLElement) => {
      stop.current?.();
      clearTimeout(timeout.current);
      const stage = backdrop.current;
      const sheet = main.current;
      const from = direction.current;
      direction.current = 1;
      if (!stage || !sheet || reduced) {
        busy.current = false;
        return;
      }

      busy.current = true;
      const tint = document.createElement("div");
      tint.style.cssText = "position:absolute;inset:0;z-index:50;background:#000;opacity:0";
      ghost.append(tint);
      ghost.style.transformOrigin = from === 1 ? "50% 0%" : "50% 100%";
      stage.replaceChildren(ghost);
      stage.style.display = "block";

      const draw = (progress: number) => {
        // Read scroll every frame: the browser may restore it after we start.
        const top = window.scrollY;
        const height = window.innerHeight;
        sheet.style.clipPath =
          from === 1
            ? `inset(${top + (1 - progress) * height}px 0px 0px 0px)`
            : `inset(0px 0px ${Math.max(0, sheet.offsetHeight - top - progress * height)}px 0px)`;
        ghost.style.transform = `translateZ(0) scale(${1 - 0.09 * progress})`;
        tint.style.opacity = String(0.6 * progress);
      };
      const finish = () => {
        sheet.style.clipPath = "";
        stage.style.display = "none";
        stage.replaceChildren();
        busy.current = false;
        stop.current = undefined;
      };

      draw(0);
      const animation = animate(0, 1, {
        duration: DURATION,
        ease: EASE,
        onUpdate: draw,
        onComplete: finish,
      });
      stop.current = () => {
        animation.stop();
        finish();
      };
    },
    [reduced],
  );

  // Leftover scroll momentum should not carry into the page that is arriving.
  useEffect(() => {
    const hold = (event: Event) => {
      if (busy.current && event.cancelable) event.preventDefault();
    };
    window.addEventListener("wheel", hold, { passive: false });
    window.addEventListener("touchmove", hold, { passive: false });
    return () => {
      window.removeEventListener("wheel", hold);
      window.removeEventListener("touchmove", hold);
    };
  }, []);

  const api = useMemo(() => ({ navigate, isBusy: () => busy.current }), [navigate]);

  return (
    <MotionConfig reducedMotion="user">
      <TransitionContext value={api}>
        {chrome}
        <div ref={backdrop} aria-hidden inert className="fixed inset-0 z-0 hidden bg-black" />
        <main id="main" ref={main} className="relative z-10 min-h-svh bg-paper">
          <Snapshot path={pathname} source={main} onSwap={reveal}>
            {children}
          </Snapshot>
        </main>
      </TransitionContext>
    </MotionConfig>
  );
}

interface SnapshotProps {
  path: string;
  source: React.RefObject<HTMLElement | null>;
  onSwap: (ghost: HTMLElement) => void;
  children: React.ReactNode;
}

/**
 * Copies the old page at the last possible moment. A class, because
 * getSnapshotBeforeUpdate has no hook equivalent; it also means links, the
 * back button and programmatic changes all take the same path.
 */
class Snapshot extends Component<SnapshotProps> {
  getSnapshotBeforeUpdate(previous: SnapshotProps) {
    const element = this.props.source.current;
    return previous.path !== this.props.path && element ? freeze(element) : null;
  }

  componentDidUpdate(_previous: SnapshotProps, _state: unknown, ghost: HTMLElement | null) {
    if (ghost) this.props.onSwap(ghost);
  }

  render() {
    return this.props.children;
  }
}
