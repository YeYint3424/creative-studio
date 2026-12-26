"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { TextButton } from "@/components/ui/text-button";
import { cn } from "@/lib/cn";
import { submitContact, validateContact, type ContactErrors } from "@/lib/contact";
import type { ContactValues } from "@/types";

const EMPTY: ContactValues = { name: "", email: "", subject: "", message: "" };

const FIELDS: {
  name: keyof ContactValues;
  label: string;
  type?: string;
  autoComplete?: string;
}[] = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message" },
];

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactValues, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const errors = validateContact(values);
  const visible: ContactErrors = Object.fromEntries(
    Object.entries(errors).filter(([name]) => touched[name as keyof ContactValues]),
  );

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    setTouched({ name: true, email: true, subject: true, message: true });
    const firstInvalid = FIELDS.find((field) => errors[field.name]);
    if (firstInvalid) {
      form.current?.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitContact(values);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  function reset() {
    setValues(EMPTY);
    setTouched({});
    setStatus("idle");
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" ? (
        <motion.div
          key="sent"
          role="status"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-title font-medium">Thank you, {values.name.trim()}.</p>
          <p className="mt-5 max-w-[40ch] text-lg leading-snug">
            Your message about “{values.subject.trim()}” is in. Replies usually take two working days.
          </p>
          <button type="button" onClick={reset} className="ink-link mt-8 min-h-11 text-lg">
            Write another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          ref={form}
          noValidate
          onSubmit={onSubmit}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          className="flex flex-col gap-7"
        >
          {FIELDS.map((field) => {
            const error = visible[field.name];
            const shared = {
              id: field.name,
              name: field.name,
              value: values[field.name],
              required: true,
              "aria-invalid": error ? true : undefined,
              "aria-describedby": error ? `${field.name}-error` : undefined,
              onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                setValues((current) => ({ ...current, [field.name]: event.target.value })),
              onBlur: () => {
                if (values[field.name]) setTouched((current) => ({ ...current, [field.name]: true }));
              },
              className: cn(
                "block w-full rounded-none border-b bg-transparent py-2 text-lead outline-none transition-[border-color,box-shadow] duration-300 focus:shadow-[0_1px_0_0_currentColor]",
                error ? "border-alert text-alert" : "border-line focus:border-ink",
              ),
            };
            return (
              <div key={field.name}>
                <label htmlFor={field.name} className="font-medium">
                  {field.label}
                </label>
                {field.name === "message" ? (
                  <textarea {...shared} rows={4} className={cn(shared.className, "field-sizing-content min-h-36 resize-none")} />
                ) : (
                  <input {...shared} type={field.type ?? "text"} autoComplete={field.autoComplete} />
                )}
                <p id={`${field.name}-error`} className="min-h-6 pt-1.5 text-sm text-alert">
                  {error}
                </p>
              </div>
            );
          })}
          {status === "failed" && (
            <p role="alert" className="text-alert">
              The message did not go through. Try again, or write to the email address on this page.
            </p>
          )}
          <TextButton type="submit" disabled={status === "sending"} className="sm:w-64">
            {status === "sending" ? "Sending…" : "Send message"}
          </TextButton>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
