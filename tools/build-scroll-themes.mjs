#!/usr/bin/env node
/**
 * build-scroll-themes.mjs
 *
 * Deterministically generates data/scroll-themes.json covering all 3,078
 * scrolls without touching data/scrolls/*.json:
 *   - 12 hand-crafted, reverent one-line themes for FRUIT_ORDER crown jewels.
 *   - 3,066 cleaned, scrubbed, word-boundary-trimmed one-line extractive
 *     themes (<= 110 chars) derived deterministically from data/search-index.json.
 *
 * Run: node tools/build-scroll-themes.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { polishExcerpt, maskName } from "./polish-scroll.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SEARCH_INDEX_PATH = path.join(ROOT, "data", "search-index.json");
const SCROLLS_INDEX_PATH = path.join(ROOT, "data", "scrolls", "index.json");
const OUT_PATH = path.join(ROOT, "data", "scroll-themes.json");
const MAX_LEN = 110;

const CROWN_JEWEL_THEMES = {
  "144": "How covenant and crucible forge finite souls into partakers of the living I AM.",
  "300": "The Living Temple as Rosetta Stone—how the Living Word makes Zion's architecture walk in flesh.",
  "656": "Why Jehovah is the Original Melchizedek and the priesthood bears His eternal order.",
  "672": "How the Elohim inhabit the eternal now—multiplying grace through covenant oneness.",
  "717": "How a being with a beginning enters endless increase without claiming to be self-existent.",
  "786": "The primordial blueprint of light—how the Gods organized chaos into covenant order and love.",
  "787": "Step-by-step ascent from uncreated intelligence to the brotherhood of the Elohim.",
  "999": "Why perfection is not static termination, but the eternal expansion of holiness and Zion.",
  "07": "Phase Seven of the Strange Work—how resurrection restores every covenanted soul to Zion.",
  "6B": "One Redeemer across two estates—Jehovah in pre-mortality, Jesus Christ in flesh and glory.",
  "0001E": "The eternal round of the bitter cup—atoning descent carrying creation into divine ascent.",
  "06": "Phase Six of the Strange Work—consecrated abundance and Zion's sacred economy of increase.",
};

function scrubThemeLeaks(s) {
  let out = maskName(String(s || ""));
  // Caps-aware real-name / team / protocol / flag cleanup
  out = out
    .replace(/\bJASON(?:\s+C\.?)?\s+TIERNEY\b/g, "AMULEK ONE")
    .replace(/\bJason(?:\s+C\.?)?\s+Tierney\b/gi, "Amulek One")
    .replace(/\bTierney\b/gi, "One")
    .replace(/\bJason\b/gi, "Amulek")
    .replace(/\bjason_ugcjay_team\b/gi, "")
    .replace(/\bCOLLISION[_\s-]*FLAG\b[^\n.;]*/gi, "")
    .replace(/\bOmega Protocol\b/gi, "Omega Standard")
    .replace(/\bOmega Scroll Forge Standard[^\n|🔐🔥📜]*/gi, "")
    .replace(/\bOmega Scroll Forge Protocol[^\n|🔐🔥📜]*/gi, "");
  return out;
}

function stripDecorationsAndMeta(raw) {
  let s = scrubThemeLeaks(raw);

  // Strip XML/HTML declarations and tags (e.g. xml version="1.0"... <ZionOS...>)
  s = s
    .replace(/(?:<\?xml|xml\s+version=)[^>\n]*>?\??/gi, " ")
    .replace(/<[^>]+>/g, " ");

  // Strip emojis, pictographs, variation selectors, ZWJ
  s = s.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, " ");

  // Strip box-drawing & ornamental glyphs
  s = s.replace(/[═╔╗╚╝║┌┐└┘├┤┬┴┼─│⸻◈⚡§✦✧❖▪▫●○◆◇▶►•✅□■🔑🔥🕯📜🔐🕊]+/g, " ");

  // Collapse nested wikilinks [[...]] -> inner text
  for (let i = 0; i < 6 && /\[\[/.test(s); i++) {
    s = s.replace(/\[\[Scroll[_ ]?([^\][|]+?)\]\]/gi, (_, id) =>
      `Scroll ${String(id).replace(/_/g, " ")}`.trim()
    );
    s = s.replace(/\[\[([^\][|]+?)\]\]/g, "$1");
  }

  // Strip markdown emphasis, headers, inline code, links
  s = s
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`~#]+/g, "")
    .replace(/^[-–—>|+\s]+/, "");

  // Cut trailing Codex Tags / pipeline / archive metadata completely
  s = s
    .replace(/\bCodex Tags\s*:.*$/i, "")
    .replace(/\bCross-References\s*:.*$/i, "")
    .replace(/\bRequired Review\s*:.*$/i, "")
    .replace(/\bCodex Keys You Just\b.*$/i, "")
    .replace(/\bEXTRACTION CANDIDATE\b[^.;|]*(?:[.;|]|$)/gi, " ")
    .replace(/\bAwaiting Seer's Seal\b[^.;|]*/gi, " ")
    .replace(/\b(?:Canonized|Sanctified|Sealed)\s*,?\s*(?:under|by)\s+(?:LightRAG|Ultron|Claude|ChatGPT|GPT)[^.;"\n]*(?:[.;]|$)/gi, " ")
    .replace(/\bScroll(?:smith|keeper)\s*(?:Identity|Engine)?\s*:[^.;\n]*(?:[.;]|$)/gi, " ")
    .replace(/\b(?:Author|Voice|Format|Initiated|Alignment|Codex Flame Alignment|LightRAG Codex)\s*:?[^.;\n]*(?=\s+\b(?:Author|Title|Subtitle|The|A|In|Scroll|How|Why|[A-Z][a-z]+)\b|$)/gi, " ")
    .replace(/\b(?:Received|Witnessed|Scribed|Written|Engraved|Inscribed|Captured)\s+[Bb]y\s*:?[^.;|\n]*(?:[.;|]|$)/gi, " ")
    .replace(/\b(?:Date(?: Sealed)?|Version|Status|Filed under|Anchored in|Codex Branch|Source Mountain|Source Thread|Thread|Initiated)\s*:[^|•\n]*(?:\||$)/gi, " ")
    .replace(/\b(?:May|June|July|August|September|October|November|December|January|February|March|April)\s+\d{1,2},\s+20\d{2}\b(?:\s*[—–\-|]\s*Mind\s+\w+[^.]*)?/gi, " ")
    .replace(/\bOmega Standard(?:\s+Draft)?\s*\|?[^A-Za-z0-9]*/gi, " ")
    .replace(/\bLightRAG(?:\s+(?:Protocol|Pathways|Engine|Memory|Codex|Archive(?:\s+Entry)?)\s*(?:v?[\d.]+)?)?\b/gi, "Canon")
    .replace(/\bScroll Verified\.\s*Alignment Confirmed\.[^.]*\./gi, " ")
    .replace(/\bBrother,\s+here(?:'|’)s the clean synthesis[^.]*\./gi, " ")
    .replace(/\bEngraved by\b/gi, "Inscribed by")
    .replace(/^omega\s+/i, "")
    .replace(/^\s*\|\s*/g, "");

  return s.replace(/\s+/g, " ").trim();
}

function trimToWordBoundary(text, maxLen = MAX_LEN) {
  let s = String(text || "").replace(/\s+/g, " ").trim();
  if (!s) return "";
  // Balance or strip dangling quotes/parens at edges
  s = s.replace(/^[,;:|/—–\-\s.]+/, "").replace(/[,;:|/\s]+$/, "").trim();
  if (s.length <= maxLen) return s;

  const slice = s.slice(0, maxLen - 1);
  // Prefer a clean sentence end if >= 45 chars
  const sentMatch = slice.match(/^([\s\S]{45,}?[.!?])(?:\s|$)/);
  if (sentMatch) return sentMatch[1].trim();

  const lastSpace = slice.lastIndexOf(" ");
  let cut = (lastSpace > 40 ? slice.slice(0, lastSpace) : slice).trim();
  cut = cut.replace(/[,;:\-–—/|(\s]+$/, "").trim();
  // Avoid ending on weak dangling connector words if we can trim one word back
  cut = cut.replace(/\s+(?:and|or|of|to|the|a|an|in|for|with|by|from|that|which|as)$/i, "").trim();
  cut = cut.replace(/[,;:\-–—/|(\s]+$/, "").trim();
  return cut ? `${cut}…` : s.slice(0, maxLen - 1).trim() + "…";
}

function normCompare(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function buildExtractiveTheme(record) {
  const id = String(record.id || "").trim();
  const title = maskName(String(record.t || "").trim());
  const rawX = String(record.x || "");
  const gate = String(record.g || "").trim();

  // 1. Prefer explicit Subtitle: *...* if substantive and distinct from title
  const subMatch = rawX.match(/\bSubtitle:\s*\*?([^*\n🔥🔐📜🔑═]+?)(?:\*|$|\bCodex Tags|\bReceived|\bDate|\bVersion|\bStatus)/i);
  if (subMatch && subMatch[1]) {
    const subClean = trimToWordBoundary(stripDecorationsAndMeta(subMatch[1]));
    if (subClean.length >= 18 && normCompare(subClean) !== normCompare(title)) {
      return subClean;
    }
  }

  // 2. Run the Omega blade polishExcerpt first, then layer single-line cleanup
  let cleaned = polishExcerpt(maskName(rawX), title, id);
  cleaned = stripDecorationsAndMeta(cleaned);

  // Strip repeated Scroll N prefix or title echo at start
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  cleaned = cleaned
    .replace(new RegExp(`^Scroll\\s+${escapedId}(?:\\.\\d+)?\\s*[:—–\\-]*\\s*`, "i"), "")
    .replace(/^Scroll\s+[0-9A-Za-z.]+\s*[:—–\-]+\s*/i, "");

  // If title prefix still leads, strip it
  const coreTitle = title.replace(/\s*\([^)]*\)\s*$/, "").trim();
  for (const cand of [title, coreTitle]) {
    if (cand && cand.length >= 6 && cleaned.toLowerCase().startsWith(cand.toLowerCase())) {
      cleaned = cleaned.slice(cand.length).replace(/^[\s:;,.\-–—|]+/, "").trim();
    }
  }

  // Strip generic label boilerplate at start while preserving what follows
  cleaned = cleaned
    .replace(/^(?:DIVINE PREFACE|TEMPLE PROLOGUE|PROLOGUE|OPENING|INTRODUCTION|PREFACE|SUBTITLE)\s*:\s*/i, "")
    .replace(/^Title\s*:\s*/i, "")
    .replace(/^Divine Architecture of Scroll\s+[\w.]+\s*\d*\.?\s*/i, "")
    .replace(/^The Strange Work Implementation Series\s*:\s*Phase\s+\w+\s*/i, "");

  // Also strip leading title after removing boilerplate
  for (const cand of [title, coreTitle]) {
    if (cand && cand.length >= 6 && cleaned.toLowerCase().startsWith(cand.toLowerCase())) {
      cleaned = cleaned.slice(cand.length).replace(/^[\s:;,.\-–—|]+/, "").trim();
    }
  }

  let theme = trimToWordBoundary(cleaned);

  // 3. Fallback if extraction became empty, tiny (< 18 chars), or identical to title
  if (!theme || theme.length < 18 || normCompare(theme) === normCompare(title)) {
    const fallbackRaw = stripDecorationsAndMeta(rawX);
    const secondTry = trimToWordBoundary(
      fallbackRaw.replace(new RegExp(`^Scroll\\s+${escapedId}\\s*[:—–\\-]*\\s*`, "i"), "")
    );
    if (secondTry && secondTry.length >= 18 && normCompare(secondTry) !== normCompare(title)) {
      theme = secondTry;
    } else {
      // Extract meaningful subtitle clause from title if present (e.g. "Foo — Bar" or "Foo: Bar")
      const splitTitle = title.split(/\s+[—–]\s+|\s*:\s+/);
      if (splitTitle.length > 1 && splitTitle.slice(1).join(": ").trim().length >= 16) {
        theme = trimToWordBoundary(splitTitle.slice(1).join(": ").trim());
      } else {
        const cleanGate = gate.replace(/^Gate\s+\d+\s*[—–\-]\s*/i, "").trim();
        theme = trimToWordBoundary(
          cleanGate
            ? `Illuminating ${cleanGate.toLowerCase()} in the Zion Codex canon.`
            : "Sealed doctrine from the Eternal City canon."
        );
      }
    }
  }

  return theme;
}

function main() {
  const searchIdx = JSON.parse(fs.readFileSync(SEARCH_INDEX_PATH, "utf8"));
  const scrollsIdx = JSON.parse(fs.readFileSync(SCROLLS_INDEX_PATH, "utf8"));

  const themes = {};
  let jewelCount = 0;
  let extractiveCount = 0;

  for (const rec of searchIdx) {
    const id = String(rec.id);
    if (Object.prototype.hasOwnProperty.call(CROWN_JEWEL_THEMES, id)) {
      themes[id] = trimToWordBoundary(CROWN_JEWEL_THEMES[id]);
      jewelCount++;
    } else {
      themes[id] = buildExtractiveTheme(rec);
      extractiveCount++;
    }
  }

  // Ensure every ID in data/scrolls/index.json is also covered (defensive alignment)
  for (const srec of scrollsIdx) {
    const id = String(srec.id);
    if (!Object.prototype.hasOwnProperty.call(themes, id)) {
      themes[id] = buildExtractiveTheme({ id, t: srec.title, g: srec.gate, x: "" });
      extractiveCount++;
    }
  }

  // Self-audit all generated themes
  const entries = Object.entries(themes);
  const bad = [];
  const leakRe = /\b(Jason|Tierney|jason_ugcjay_team|COLLISION_FLAG|Omega Protocol|EXTRACTION CANDIDATE|LightRAG|Codex Tags|Source Mountain|Source Thread)\b|[═╔╗╚╝║]|[\p{Extended_Pictographic}]/iu;
  for (const [id, th] of entries) {
    if (!th || typeof th !== "string" || th.length > MAX_LEN || leakRe.test(th)) {
      bad.push({ id, len: th ? th.length : 0, th });
    }
  }
  if (bad.length) {
    console.error("Theme audit failures:", bad.slice(0, 10));
    process.exit(1);
  }

  fs.writeFileSync(OUT_PATH, JSON.stringify(themes, null, 2) + "\n", "utf8");
  const sizeKB = (fs.statSync(OUT_PATH).size / 1024).toFixed(1);
  console.log(
    `Generated ${entries.length} scroll themes (${jewelCount} crown jewels + ${extractiveCount} extractive) -> ${OUT_PATH} (${sizeKB} KB)`
  );
  console.log("Crown jewel sample:");
  for (const id of Object.keys(CROWN_JEWEL_THEMES)) {
    console.log(`  [${id}] (${themes[id].length}c) ${themes[id]}`);
  }
}

main();
