// One reusable Google Sheets formula that turns a messy pasted
// mailing list into a clean, deduplicated, sorted one: the hour
// usually lost to trimming spaces, fixing capitals, deleting
// duplicate rows by eye, and re-sorting after every import.
// The entry text carries the formula, a tiny example table, a
// when-to-use line, and an error checklist, per the brief.
// Why the formula holds together: MAP normalises every cell
// before any comparison happens, so TRIM and LOWER remove the
// two disguises duplicates usually wear. FILTER then drops the
// blanks that normalising creates, UNIQUE collapses repeats,
// and SORT gives a stable order a reader can scan top to bottom.
// LET names the cleaned column once, so each later step refers
// to the same values instead of recomputing them differently.
// The program itself is deliberately dull and deterministic:
// a fixed array of lines joined with newlines, written once to
// /output/entry.txt, with no input, randomness, or clock read.
// That keeps the output identical on every run and comfortably
// inside the 1-1000 character, non-blank gate for the entry.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Clean a messy mailing list in one paste (Google Sheets):",
  "=LET(x,MAP(A2:A1000,LAMBDA(v,LOWER(TRIM(v)))),SORT(UNIQUE(FILTER(x,x<>\"\"))))",
  "",
  "Example — A2:A6 in, formula spills from C2:",
  "A: ' Ana@X.com ' | 'ana@x.com' | (blank) | 'BOB@x.com' | ' ana@x.com'",
  "C: ana@x.com",
  "   bob@x.com",
  "",
  "Use it: after importing signups, RSVPs, or CRM exports, whenever the same address returns wearing different spaces and capitals.",
  "",
  "Error checklist:",
  "- #REF! means cells under the formula are not empty; clear the spill area first.",
  "- Grow A2:A1000 if the paste runs past row 1000, or late rows vanish silently.",
  "- Typos stay separate people: ana@x.con never merges with ana@x.com, so eyeball near-duplicates.",
  "- Numbers pasted as text stay text; this cleans addresses, it does not validate them.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
