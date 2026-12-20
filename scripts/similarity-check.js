#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Compares user-facing copy of every Krithik Safety Nets & Invisible Grills page
 * against pigeon-guard-solutions and every sibling project in scratch/ (read-only).
 * Uses TypeScript AST to extract genuine JSX text, metadata, and prose strings only.
 * Target: < 10% n-gram similarity per page across all sibling projects.
 */

const fs = require("fs");
const path = require("path");
const ts = require("typescript");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const SCRATCH_ROOT = path.resolve(PROJECT_ROOT, "..");
const SHINGLE_SIZE = 4;
const THRESHOLD = 0.1; // 10%

const SKIP_JSX_ATTRS = new Set([
  "className",
  "class",
  "d",
  "viewBox",
  "fill",
  "stroke",
  "strokeWidth",
  "strokeLinecap",
  "strokeLinejoin",
  "sizes",
  "src",
  "href",
  "id",
  "htmlFor",
  "type",
  "name",
  "role",
  "rel",
  "target",
  "autoComplete",
  "tabIndex",
  "xmlns",
  "key",
  "strategy",
  "loading",
  "referrerPolicy",
  "aria-hidden",
  "aria-invalid",
  "aria-required",
  "aria-expanded",
  "aria-current",
  "aria-describedby",
]);

function walkFiles(dir, exts, results = []) {
  if (!fs.existsSync(dir)) return results;
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return results;
  }
  for (const entry of entries) {
    if (
      entry.name === "node_modules" ||
      entry.name === ".next" ||
      entry.name === ".git" ||
      entry.name === ".vercel" ||
      entry.name === "dist" ||
      entry.name === "build"
    ) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, results);
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

function isProseString(val) {
  const s = val.trim();
  if (!s || !s.includes(" ") || !/[a-zA-Z]{3,}/.test(s)) return false;
  if (/^(use client|use server|http|https:|mailto:|tel:|\/images\/)/.test(s)) return false;
  if (/(px-|py-|bg-|text-|border-|hover:|focus:|rounded-|grid-cols|flex-|max-w-|w-\d|h-\d|sm:|md:|lg:|xl:)/.test(s)) {
    return false;
  }
  return true;
}

function extractVisibleText(source, fileName = "file.tsx") {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    fileName.endsWith(".tsx") || fileName.endsWith(".jsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  );

  const chunks = [];

  function visit(node) {
    // Skip import/export declarations' module specifiers
    if (ts.isImportDeclaration(node)) return;

    // Skip skipped JSX attributes
    if (ts.isJsxAttribute(node)) {
      const attrName = node.name.getText(sf);
      if (SKIP_JSX_ATTRS.has(attrName)) return;
    }

    if (ts.isJsxText(node)) {
      const txt = node.getText(sf).replace(/\s+/g, " ").trim();
      if (txt && /[a-zA-Z]{2,}/.test(txt)) {
        chunks.push(txt);
      }
      return;
    }

    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      if (isProseString(node.text)) {
        chunks.push(node.text);
      }
      return;
    }

    if (ts.isTemplateExpression(node)) {
      const parts = [node.head.text];
      for (const span of node.templateSpans) {
        parts.push(span.literal.text);
      }
      const joined = parts.join(" ").replace(/\s+/g, " ").trim();
      if (isProseString(joined)) {
        chunks.push(joined);
      }
      return;
    }

    ts.forEachChild(node, visit);
  }

  visit(sf);

  return chunks
    .join(" ")
    .replace(/&amp;/g, "and")
    .replace(/&apos;|&#39;|&rsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;|&quot;/g, '"')
    .replace(/&bull;/g, " ");
}

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0);
}

function buildShingles(tokens, n = SHINGLE_SIZE) {
  const set = new Set();
  if (tokens.length < n) return set;
  for (let i = 0; i <= tokens.length - n; i++) {
    set.add(tokens.slice(i, i + n).join(" "));
  }
  return set;
}

function readFilesText(filePaths) {
  return filePaths
    .map((fp) => {
      try {
        return extractVisibleText(fs.readFileSync(fp, "utf8"), fp);
      } catch {
        return "";
      }
    })
    .join(" ");
}

function getKrithikPages() {
  const r = (rel) => path.join(PROJECT_ROOT, rel);

  const serviceSlugs = [
    "balcony-safety-nets",
    "children-safety-nets",
    "pet-safety-nets",
    "pigeon-safety-nets",
    "duct-area-safety-nets",
    "building-safety-nets",
    "bird-spikes",
    "balcony-invisible-grills",
    "window-invisible-grills",
    "staircase-invisible-grills",
    "ceiling-cloth-hangers",
    "balcony-cloth-hangers",
    "cricket-practice-nets",
    "sports-nets",
  ];

  const blogSlugs = [
    "invisible-grill-guide-vijayawada",
    "balcony-safety-net-selection-guide",
    "child-safety-for-apartments",
    "pigeon-net-installation-guide",
  ];

  const indexableCitySlugs = [
    "vijayawada",
    "guntur",
    "mangalagiri",
    "tenali",
    "eluru",
    "machilipatnam",
    "rajahmundry",
    "kakinada",
    "visakhapatnam",
    "ongole",
    "nellore",
    "tirupati",
    "kurnool",
    "anantapur",
    "kadapa",
    "vizianagaram",
    "srikakulam",
    "bhimavaram",
    "chittoor",
    "nandyal",
  ];

  const areaDetailBase = readFilesText([r("src/app/areas/[area]/page.tsx")]);
  const areaPages = indexableCitySlugs.map((slug) => {
    const blockMatch = fs
      .readFileSync(r("src/lib/data/areas.ts"), "utf8")
      .match(new RegExp(`slug:\\s*"${slug}"[\\s\\S]*?(?=slug:\\s*"|\\n\\];)`));
    const areaText = blockMatch ? extractVisibleText(blockMatch[0], "area.ts") : "";
    return {
      route: `/areas/${slug}`,
      customText: `${areaDetailBase} ${areaText}`,
    };
  });

  const pages = [
    {
      route: "/",
      files: [
        r("src/app/page.tsx"),
        r("src/components/sections/HeroCarousel.tsx"),
        r("src/components/sections/MarqueeTicker.tsx"),
        r("src/components/sections/ServiceCategories.tsx"),
        r("src/components/sections/FeaturedServices.tsx"),
        r("src/components/sections/WhyChooseUs.tsx"),
        r("src/components/sections/InstallationProcess.tsx"),
        r("src/components/sections/Materials.tsx"),
        r("src/components/sections/ServiceAreas.tsx"),
        r("src/components/sections/FAQAccordion.tsx"),
        r("src/components/forms/ContactForm.tsx"),
      ],
    },
    {
      route: "/about",
      files: [r("src/app/about/page.tsx")],
    },
    {
      route: "/contact",
      files: [r("src/app/contact/page.tsx"), r("src/components/forms/ContactForm.tsx")],
    },
    {
      route: "/services",
      files: [r("src/app/services/page.tsx"), r("src/lib/data/services.ts")],
    },
    {
      route: "/services/safety-nets",
      files: [r("src/app/services/safety-nets/page.tsx"), r("src/lib/data/services.ts")],
    },
    {
      route: "/services/invisible-grills",
      files: [r("src/app/services/invisible-grills/page.tsx"), r("src/lib/data/services.ts")],
    },
    {
      route: "/services/cloth-hangers",
      files: [r("src/app/services/cloth-hangers/page.tsx"), r("src/lib/data/services.ts")],
    },
    {
      route: "/services/sports-nets",
      files: [r("src/app/services/sports-nets/page.tsx"), r("src/lib/data/services.ts")],
    },
    {
      route: "/areas",
      files: [r("src/app/areas/page.tsx"), r("src/lib/data/areas.ts")],
    },
    ...areaPages,
    {
      route: "/blog",
      files: [r("src/app/blog/page.tsx"), r("src/app/blog/BlogFilterClient.tsx"), r("src/utils/blogData.ts")],
    },
    {
      route: "/privacy-policy",
      files: [r("src/app/privacy-policy/page.tsx")],
    },
    {
      route: "/terms-and-conditions",
      files: [r("src/app/terms-and-conditions/page.tsx")],
    },
    {
      route: "/search",
      files: [r("src/app/search/page.tsx"), r("src/app/search/SearchCoreClient.tsx")],
    },
  ];

  const servicesSource = fs.readFileSync(r("src/lib/data/services.ts"), "utf8");
  for (const slug of serviceSlugs) {
    const blockMatch = servicesSource.match(new RegExp(`slug:\\s*"${slug}"[\\s\\S]*?(?=slug:\\s*"|];)`));
    const serviceText = blockMatch ? extractVisibleText(blockMatch[0], "service.ts") : "";
    const sharedText = readFilesText([
      r("src/app/services/[service]/page.tsx"),
      r("src/components/sections/service-page/ServiceHero.tsx"),
      r("src/components/sections/service-page/ServiceContent.tsx"),
      r("src/components/sections/service-page/ServiceProcess.tsx"),
    ]);
    pages.push({
      route: `/services/${slug}`,
      customText: `${sharedText} ${serviceText}`,
    });
  }

  const areasSource = fs.readFileSync(r("src/lib/data/areas.ts"), "utf8");
  const vjaMatch = areasSource.match(/slug:\s*"vijayawada"[\s\S]*?(?=slug:\s*"guntur")/);
  const vjaText = vjaMatch ? extractVisibleText(vjaMatch[0], "area.ts") : "";
  pages.push({
    route: "/services/[service]/vijayawada",
    customText: `${readFilesText([
      r("src/app/services/[service]/[area]/page.tsx"),
      r("src/components/forms/QuickLeadForm.tsx"),
    ])} ${vjaText}`,
  });

  const blogSource = fs.readFileSync(r("src/utils/blogData.ts"), "utf8");
  for (const slug of blogSlugs) {
    const postMatch = blogSource.match(new RegExp(`"${slug}":\\s*\\{[\\s\\S]*?(?=\\n  "[a-z-]+":|\\n\\};)`));
    const postText = postMatch ? extractVisibleText(postMatch[0], "blog.ts") : "";
    pages.push({
      route: `/blog/${slug}`,
      customText: `${readFilesText([r("src/app/blog/[slug]/page.tsx")])} ${postText}`,
    });
  }

  return pages.map((p) => ({
    route: p.route,
    text: p.customText !== undefined ? p.customText : readFilesText(p.files),
  }));
}

function getSiblingProjects() {
  const siblings = [];
  const entries = fs.readdirSync(SCRATCH_ROOT, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const dir = path.join(SCRATCH_ROOT, entry.name);
    if (path.resolve(dir) === PROJECT_ROOT) continue;
    if (!fs.existsSync(path.join(dir, "package.json"))) continue;

    const srcDir = fs.existsSync(path.join(dir, "src")) ? path.join(dir, "src") : dir;
    const codeFiles = walkFiles(srcDir, [".ts", ".tsx", ".js", ".jsx"]);
    if (codeFiles.length === 0) continue;

    const tokens = tokenize(readFilesText(codeFiles));
    const shingles = buildShingles(tokens, SHINGLE_SIZE);
    siblings.push({ name: entry.name, shingles });
  }
  return siblings;
}

function main() {
  const pages = getKrithikPages();
  const siblings = getSiblingProjects();
  const debug = process.argv.includes("--debug");

  console.log(
    `Comparing ${pages.length} Krithik pages against ${siblings.length} sibling projects (${SHINGLE_SIZE}-gram word shingles):\n`
  );

  let anyFailed = false;

  for (const page of pages) {
    const tokens = tokenize(page.text);
    const pageShingles = buildShingles(tokens, SHINGLE_SIZE);

    let maxSim = 0;
    let maxSibling = "none";
    let matchedSample = [];

    for (const sib of siblings) {
      if (pageShingles.size === 0 || sib.shingles.size === 0) continue;
      let overlap = 0;
      const samples = [];
      for (const s of pageShingles) {
        if (sib.shingles.has(s)) {
          overlap++;
          if (debug || samples.length < 3) samples.push(s);
        }
      }
      const sim = overlap / pageShingles.size;
      if (sim > maxSim) {
        maxSim = sim;
        maxSibling = sib.name;
        matchedSample = samples;
      }
    }

    const pct = (maxSim * 100).toFixed(2);
    const pass = maxSim < THRESHOLD;
    if (!pass) anyFailed = true;
    const status = pass ? "PASS" : "FAIL";
    console.log(
      `[${status}] ${page.route.padEnd(36)} | max=${pct.padStart(5)}% (${maxSibling}) | shingles=${pageShingles.size}` +
        (matchedSample.length ? ` | sample: "${matchedSample[0]}"` : "")
    );
    if (debug && !pass) {
      console.log("   OVERLAPS:", matchedSample.join(" | "));
    }
  }

  console.log("\nOverall:", anyFailed ? "FAILED (some pages >= 10%)" : "PASSED (all pages < 10%)");
  process.exit(anyFailed ? 1 : 0);
}

main();
