"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/cn";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
  className?: string;
  /** Dim the page behind. Off for sheets that cover everything. */
  scrim?: boolean;
}

/**
 * A native <dialog>, so focus trapping, Escape and inert background come from
 * the browser. Framer handles the exit, then the element unmounts.
 */
export function Modal({ open, ...props }: ModalProps) {
  return <AnimatePresence>{open && <Dialog key="dialog" {...props} />}</AnimatePresence>;
}

function Dialog({
  onClose,
  label,
  children,
  className,
  scrim = true,
}: Omit<ModalProps, "open">) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    const root = document.documentElement;
    dialog?.showModal();
    root.style.overflow = "hidden";
    return () => {
      dialog?.close();
      root.style.overflow = "";
    };
  }, []);

  return (
    <motion.dialog
      ref={ref}
      aria-label={label}
      className={cn(
        "fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-ink",
        className,
      )}
      initial="closed"
      animate="open"
      exit="closed"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
    >
      {scrim && (
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-ink/50"
          onClick={onClose}
          variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
          transition={{ duration: 0.35 }}
        />
      )}
      {children}
    </motion.dialog>
  );
}
