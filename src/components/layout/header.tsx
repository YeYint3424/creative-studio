"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { OrientationToggle } from "@/components/project-index/orientation-toggle";
import { TransitionLink } from "@/components/ui/transition-link";
import { about } from "@/data/about";
import { archive, navigation } from "@/data/navigation";
import { useCart } from "@/hooks/use-cart";
import { cartStore } from "@/lib/cart-store";
import { cn } from "@/lib/cn";
import type { NavigationItem } from "@/types";

/** Project pages leave the middle of the bar to the pictures and move Contact to the foot. */
const PROJECT_COLUMNS = [
  "md:col-start-8 lg:col-start-10",
  "md:col-start-9 lg:col-start-11",
  "md:col-start-10 md:col-span-3 justify-self-end lg:col-start-12 lg:col-span-1",
];

const COLUMNS = [
  "md:col-start-7 lg:col-start-9",
  "md:col-start-8 lg:col-start-10",
  "md:col-start-9 md:col-span-2 lg:col-start-11 lg:col-span-1",
  "md:col-start-12",
];

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const inProject = pathname.startsWith("/projects/");
  const showCart = !inProject && (count > 0 || pathname.startsWith("/shop"));
  const links = inProject ? navigation.slice(0, 3) : navigation;
  const columns = inProject ? PROJECT_COLUMNS : COLUMNS;

  // Step aside while reading down the page; return on the way up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    if (y < 120) setHidden(false);
    else if (Math.abs(delta) > 3) setHidden(delta > 0);
  });

  return (
    <>
      {/* Over the index it inverts against the strip; on projects it stays clear of the column. */}
      <header
        className={cn(
          "label pointer-events-none fixed inset-x-0 top-0 z-50 bg-paper transition-transform duration-500 ease-swift focus-within:translate-y-0",
          pathname === "/" && "lg:bg-transparent lg:text-[#fcfcfc] lg:mix-blend-difference",
          inProject && "lg:bg-transparent",
          hidden && !inProject && "-translate-y-full",
        )}
      >
        <div className="page-grid h-(--bar) grid-rows-1 items-center *:pointer-events-auto *:row-start-1">
          <Reveal order={0} className="col-span-4 col-start-1 md:col-span-2 lg:col-span-1">
            <TransitionLink href="/" className="block py-3.5 whitespace-nowrap">
              {about.name}
            </TransitionLink>
          </Reveal>
          <Reveal order={1} className="hidden md:col-start-3 md:block lg:col-start-2">
            <NavLink item={archive} pathname={pathname} />
          </Reveal>
          {pathname === "/" && (
            <Reveal order={2} className="col-span-4 col-start-5 justify-self-center md:col-span-2 md:col-start-4 md:justify-self-start lg:col-span-3 lg:col-start-3">
              <OrientationToggle />
            </Reveal>
          )}
          {showCart && (
            <Reveal order={3} className="col-span-2 col-start-9 justify-self-end md:col-span-1 md:col-start-11 md:justify-self-start lg:col-start-8">
              <button
                type="button"
                onClick={cartStore.open}
                className="h-11 whitespace-nowrap uppercase tabular-nums"
                aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
              >
                Cart {count}
              </button>
            </Reveal>
          )}
          <nav aria-label="Main" className="hidden md:contents">
            {links.map((item, index) => (
              <Reveal
                key={`${inProject}${item.href}`}
                order={4 + index}
                className={cn("hidden md:block", columns[index], index === 3 && "justify-self-end")}
              >
                <NavLink item={item} pathname={pathname} />
              </Reveal>
            ))}
          </nav>
          <div className="col-span-2 col-start-11 justify-self-end md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              className="-mr-3 h-11 px-3 uppercase"
            >
              Menu
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

function Reveal({
  order,
  className,
  children,
}: {
  order: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1 + order * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function NavLink({ item, pathname }: { item: NavigationItem; pathname: string }) {
  const active = pathname === item.href || (item !== archive && pathname.startsWith(item.href));
  return (
    <TransitionLink
      href={item.href}
      aria-current={active ? "page" : undefined}
      className="group flex w-max items-center gap-1.5 py-3.5"
    >
      {active && <span aria-hidden className="size-1.5 bg-current" />}
      <span className="block overflow-hidden">
        <span className="relative block transition-transform duration-500 ease-swift group-hover:-translate-y-full">
          {item.label}
          <span aria-hidden className="absolute top-full left-0">
            {item.label}
          </span>
        </span>
      </span>
    </TransitionLink>
  );
}
