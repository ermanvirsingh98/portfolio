#!/usr/bin/env node
/**
 * Import LinkedIn recommendations from a data export CSV into testimonials.json.
 *
 * Export: LinkedIn → Settings → Data privacy → Get a copy of your data → Recommendations
 * Then unzip and pass the "Recommendations Received.csv" path.
 *
 * Usage:
 *   node scripts/import-linkedin-recommendations.mjs path/to/Recommendations\ Received.csv
 *   npm run import:linkedin-recommendations -- path/to/export.zip
 */

import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT = resolve(__dirname, "../src/content/testimonials.json");

const RECEIVED_CSV_NAMES = [
  "Recommendations Received.csv",
  "Recommendations_Received.csv",
  "recommendations_received.csv",
];

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
      continue;
    }

    if (ch === ",") {
      row.push(field);
      field = "";
      continue;
    }

    if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && next === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      continue;
    }

    field += ch;
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function normalizeHeader(header) {
  return header.trim().toLowerCase().replace(/\s+/g, " ");
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function initials(first, last) {
  const a = (first?.[0] ?? "").toUpperCase();
  const b = (last?.[0] ?? "").toUpperCase();
  return `${a}${b}` || "??";
}

function formatDate(raw) {
  if (!raw?.trim()) return undefined;
  const d = new Date(raw.trim());
  if (Number.isNaN(d.getTime())) return raw.trim();
  return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function findReceivedCsvInZipDir(dir) {
  for (const name of RECEIVED_CSV_NAMES) {
    const full = join(dir, name);
    if (existsSync(full)) return full;
  }
  const match = readdirSync(dir).find((f) =>
    /recommendations.*received/i.test(f) && f.endsWith(".csv")
  );
  return match ? join(dir, match) : null;
}

function resolveInputPath(inputPath) {
  const abs = resolve(process.cwd(), inputPath);
  if (!existsSync(abs)) {
    throw new Error(`File not found: ${abs}`);
  }

  if (abs.endsWith(".zip")) {
    throw new Error(
      "Unzip the LinkedIn export first, then pass the Recommendations Received.csv file."
    );
  }

  if (abs.endsWith(".csv")) return abs;

  const stat = readdirSync(abs);
  const csv = findReceivedCsvInZipDir(abs);
  if (csv) return csv;

  throw new Error(
    `No recommendations CSV found in ${abs}. Expected one of: ${RECEIVED_CSV_NAMES.join(", ")}`
  );
}

function mapRow(headers, values) {
  const record = {};
  headers.forEach((h, i) => {
    record[h] = values[i] ?? "";
  });
  return record;
}

function getField(record, ...candidates) {
  for (const key of Object.keys(record)) {
    const norm = normalizeHeader(key);
    if (candidates.some((c) => norm === normalizeHeader(c))) {
      return record[key]?.trim() ?? "";
    }
  }
  return "";
}

function rowToTestimonial(record, siteName = "Manvir") {
  const first = getField(record, "Recommender First Name", "First Name");
  const last = getField(record, "Recommender Last Name", "Last Name");
  const name = [first, last].filter(Boolean).join(" ").trim();
  if (!name) return null;

  const status = getField(record, "Recommendation status", "Status").toUpperCase();
  if (status && status !== "VISIBLE" && status !== "DISPLAYED") return null;

  const content = getField(record, "Recommendation", "Recommendation Text", "Text");
  if (!content) return null;

  const company = getField(record, "Recommender Company", "Company");
  const role = getField(record, "Recommender Title", "Title", "Job Title");
  const date = formatDate(getField(record, "Recommendation Date", "Date"));

  const relationshipParts = [];
  if (role && company) relationshipParts.push(`${role} at ${company}`);
  else if (company) relationshipParts.push(company);
  else if (role) relationshipParts.push(role);

  return {
    id: slugify(name),
    name,
    role: role || "",
    company: company || "",
    relationship:
      relationshipParts.length > 0
        ? `${name} — ${relationshipParts.join(", ")}`
        : `${name} recommended ${siteName} on LinkedIn`,
    ...(date ? { date } : {}),
    content,
    avatar: initials(first, last),
  };
}

function loadExisting() {
  if (!existsSync(OUTPUT)) return [];
  try {
    return JSON.parse(readFileSync(OUTPUT, "utf8"));
  } catch {
    return [];
  }
}

function mergeLinkedInUrls(imported, existing) {
  const byId = new Map(existing.map((t) => [t.id, t]));
  const byName = new Map(existing.map((t) => [t.name.toLowerCase(), t]));

  return imported.map((item) => {
    const prev = byId.get(item.id) ?? byName.get(item.name.toLowerCase());
    if (prev?.linkedInUrl) return { ...item, linkedInUrl: prev.linkedInUrl };
    if (prev?.imageUrl) return { ...item, imageUrl: prev.imageUrl };
    return item;
  });
}

function main() {
  const input = process.argv[2];
  if (!input) {
    console.error(
      "Usage: node scripts/import-linkedin-recommendations.mjs <Recommendations Received.csv>"
    );
    process.exit(1);
  }

  const csvPath = resolveInputPath(input);
  const raw = readFileSync(csvPath, "utf8");
  const rows = parseCsv(raw);

  if (rows.length < 2) {
    console.error("CSV appears empty or missing data rows.");
    process.exit(1);
  }

  const headers = rows[0];
  const testimonials = [];
  let skippedStatus = 0;
  let skippedNoText = 0;

  for (let i = 1; i < rows.length; i++) {
    const record = mapRow(headers, rows[i]);
    const status = getField(record, "Recommendation status", "Status").toUpperCase();
    const content = getField(record, "Recommendation", "Recommendation Text", "Text");

    if (status && status !== "VISIBLE" && status !== "DISPLAYED") {
      skippedStatus++;
      continue;
    }
    if (!content) {
      skippedNoText++;
      continue;
    }

    const item = rowToTestimonial(record);
    if (item) testimonials.push(item);
  }

  if (testimonials.length === 0) {
    console.error(
      "No recommendations imported. LinkedIn exports sometimes omit recommendation text — copy them manually from your profile instead."
    );
    console.error(`Skipped ${skippedStatus} hidden, ${skippedNoText} without text.`);
    process.exit(1);
  }

  const merged = mergeLinkedInUrls(testimonials, loadExisting());
  writeFileSync(OUTPUT, `${JSON.stringify(merged, null, 2)}\n`, "utf8");

  console.log(`Imported ${merged.length} recommendation(s) from ${basename(csvPath)}`);
  console.log(`Wrote ${OUTPUT}`);
  if (skippedStatus > 0) console.log(`Skipped ${skippedStatus} non-visible recommendation(s).`);
  if (skippedNoText > 0) {
    console.log(
      `Skipped ${skippedNoText} row(s) without text (older LinkedIn exports omit the recommendation body).`
    );
  }
}

main();
