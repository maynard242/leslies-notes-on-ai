import { NOTE_SECTIONS, type NoteSection } from "@/lib/sections";

export function validateFrontMatter(
  slug: string,
  data: Record<string, unknown>,
  content: string,
): void {
  const required = ["title", "description", "kind", "section", "published", "updated", "status", "topics"] as const;

  for (const field of required) {
    if (data[field] === undefined || data[field] === "") {
      throw new Error(`${slug}: missing ${field}`);
    }
  }

  for (const field of ["title", "description"] as const) {
    if (typeof data[field] !== "string" || !data[field].trim()) {
      throw new Error(`${slug}: ${field} must be a non-empty string`);
    }
  }

  if (typeof data.kind !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.kind)) {
    throw new Error(`${slug}: kind must be a kebab-case value`);
  }

  if (!NOTE_SECTIONS.includes(data.section as NoteSection)) {
    throw new Error(`${slug}: section must be ${new Intl.ListFormat("en-US", { type: "disjunction" }).format(NOTE_SECTIONS)}`);
  }

  if (!Array.isArray(data.topics) || !data.topics.length || data.topics.some((topic) => typeof topic !== "string" || !topic.trim())) {
    throw new Error(`${slug}: topics must be a non-empty string array`);
  }

  if (!["Draft", "Reviewed", "Maintained", "Archived"].includes(data.status as string)) {
    throw new Error(`${slug}: status must be Draft, Reviewed, Maintained, or Archived`);
  }

  for (const field of ["published", "updated", ...(data.checked === undefined ? [] : ["checked"])] as const) {
    const value = data[field];
    const parsed = typeof value === "string" ? new Date(`${value}T00:00:00Z`) : null;
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || !parsed || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
      throw new Error(`${slug}: ${field} must be a valid YYYY-MM-DD date`);
    }
  }

  if (data.version !== undefined && (typeof data.version !== "string" || !data.version.trim())) {
    throw new Error(`${slug}: version must be a non-empty string when provided`);
  }

  if (data.order !== undefined && (typeof data.order !== "number" || !Number.isFinite(data.order))) {
    throw new Error(`${slug}: order must be a finite number when provided`);
  }

  if (!content.match(/^# /m)) {
    throw new Error(`${slug}: content must contain an H1`);
  }
}
