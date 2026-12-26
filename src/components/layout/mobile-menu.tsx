"use client";

import { motion } from "framer-motion";
import { Modal } from "@/components/ui/modal";
import { TransitionLink } from "@/components/ui/transition-link";
import { about } from "@/data/about";
import { archive, navigation, socials } from "@/data/navigation";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} label="Menu" scrim={false}>
      <motion.div
        className="page-x absolute inset-0 flex flex-col justify-between overflow-y-auto bg-ink pb-6 text-paper"
        variants={{
          closed: { clipPath: "inset(0% 0% 100% 0%)" },
          open: { clipPath: "inset(0% 0% 0% 0%)" },
        }}
        transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="flex h-14 shrink-0 items-center justify-between">
          <span className="font-medium">{about.name}</span>
          <button type="button" onClick={onClose} className="-mr-3 min-h-11 px-3 font-medium">
            Close
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul>
            {[{ label: "Index", href: "/" }, archive, ...navigation].map((item, index) => (
              <li key={item.href} className="overflow-hidden">
                <motion.div
                  variants={{ closed: { y: "105%" }, open: { y: "0%" } }}
                  transition={{ duration: 0.6, delay: 0.12 + index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TransitionLink
                    href={item.href}
                    beforeNavigate={onClose}
                    className="block py-1 text-[clamp(2.75rem,14vw,5rem)] leading-none font-medium tracking-[-0.055em]"
                  >
                    {item.label}
                  </TransitionLink>
                </motion.div>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 pt-8">
          <a href={`mailto:${about.email}`} className="ink-link">
            {about.email}
          </a>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </Modal>
  );
}
