import type { ContactValues } from "@/types";

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL.test(values.email.trim()))
    errors.email = "Enter a full address, like name@example.com.";
  if (!values.subject.trim()) errors.subject = "Add a subject.";
  if (!values.message.trim()) errors.message = "Write a message.";
  else if (values.message.trim().length < 20)
    errors.message = "Say a little more: at least 20 characters.";
  return errors;
}

/**
 * MOCK. Nothing is sent anywhere. Replace the body with a real request and
 * throw on failure; the form already shows an error state when this rejects.
 */
export async function submitContact(values: ContactValues): Promise<void> {
  void values;
  await new Promise((resolve) => setTimeout(resolve, 900));
}
