// Allowed values for the join form. The form, the registration API and the import
// script all read these, so they can't drift apart.

export const DEPARTMENTS = [
  "Mechanical Engineering",
  "Computer Science",
  "Electronics Engineering",
  "Civil Engineering",
  "Chemical Engineering",
  "Aerospace Engineering",
  "Other",
] as const;

export const YEARS = ["First Year", "Second Year", "Third Year", "Final Year", "Post-Graduate"] as const;

export type Department = (typeof DEPARTMENTS)[number];
export type Year = (typeof YEARS)[number];

export const NAME_MAX = 100;
export const MOTIVATION_MAX = 1000;

/** `AEA-2026-0042` */
export const MEMBER_ID_PATTERN = /^AEA-(\d{4})-(\d{4})$/;

export function isDepartment(value: unknown): value is Department {
  return typeof value === "string" && (DEPARTMENTS as readonly string[]).includes(value);
}

export function isYear(value: unknown): value is Year {
  return typeof value === "string" && (YEARS as readonly string[]).includes(value);
}

/** Trims and collapses inner whitespace: "  Jane   Doe " → "Jane Doe". */
export function cleanName(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}
