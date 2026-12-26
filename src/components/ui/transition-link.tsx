"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePageTransition } from "@/components/animations/page-transition";

interface TransitionLinkProps extends Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> {
  href: string;
  /** Which way the next page comes in: 1 from below, -1 from above. */
  direction?: 1 | -1;
  beforeNavigate?: () => void;
  /** Take over the departure, for links with something to do first. */
  onTravel?: () => void;
}

/** A normal Link (prefetch, new tab and no-JS all work) that leaves via the page transition. */
export function TransitionLink({
  href,
  direction,
  beforeNavigate,
  onTravel,
  ...props
}: TransitionLinkProps) {
  const { navigate } = usePageTransition();
  return (
    <Link
      {...props}
      href={href}
      onNavigate={(event) => {
        event.preventDefault();
        beforeNavigate?.();
        if (onTravel) onTravel();
        else navigate(href, { direction });
      }}
    />
  );
}
