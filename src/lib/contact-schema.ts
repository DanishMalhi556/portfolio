import * as z from "zod/mini";
import { site } from "@/content/site";

const { form } = site.contact;
const subjects = form.subjects as [string, ...string[]];

/** Shared by the contact form (client, lazy-loaded) and /api/contact (server). zod/mini keeps it small. */
export const contactSchema = z.object({
  name: z.string().check(z.trim(), z.minLength(2, form.errors.name), z.maxLength(80, form.errors.name)),
  email: z.string().check(z.trim(), z.email(form.errors.email), z.maxLength(200, form.errors.email)),
  subject: z.enum(subjects, form.errors.subject),
  message: z.string().check(z.trim(), z.minLength(10, form.errors.message), z.maxLength(5000)),
  // Honeypot: real people never see or fill this.
  company: z.optional(z.string()),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = "name" | "email" | "subject" | "message";

export function fieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const errors: Partial<Record<ContactField, string>> = {};
  for (const issue of issues) {
    const field = issue.path[0] as ContactField;
    errors[field] ??= issue.message;
  }
  return errors;
}
