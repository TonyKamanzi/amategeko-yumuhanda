import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { PRODUCTION_URL } from "@/lib/seo";

const ROOT_DIR = process.cwd();
const APP_DIR = path.join(/*turbopackIgnore: true*/ ROOT_DIR, "app");
const PAGE_FILE_NAMES = new Set(["page.tsx", "page.ts", "page.jsx", "page.js"]);

// Exclude non-public, administrative, authentication, and private route segments.
const EXCLUDED_SEGMENTS = new Set([
  "api",
  "admin",
  "auth",
  "login",
  "logout",
  "register",
  "signin",
  "signup",
  "account",
  "dashboard",
  "private",
  "settings",
  "profile",
  "verify",
  "reset-password",
]);

// Source dependencies that affect the homepage content/output beyond app/page.tsx.
const HOME_CONTENT_DEPS = [
  path.join(/*turbopackIgnore: true*/ ROOT_DIR, "app/layout.tsx"),
  path.join(/*turbopackIgnore: true*/ ROOT_DIR, "components/QuizApp.tsx"),
  path.join(/*turbopackIgnore: true*/ ROOT_DIR, "components/StartScreen.tsx"),
  path.join(/*turbopackIgnore: true*/ ROOT_DIR, "lib/questions.ts"),
];

function isExcludedDirectory(name: string): boolean {
  return (
    name.startsWith("_") ||
    name.startsWith("@") ||
    name.startsWith("[") ||
    EXCLUDED_SEGMENTS.has(name.toLowerCase())
  );
}

function isNonIndexablePage(filePath: string): boolean {
  try {
    const source = fs.readFileSync(filePath, "utf8");
    return /robots\s*:\s*\{[\s\S]*?index\s*:\s*false/.test(source);
  } catch {
    return false;
  }
}

function latestModifiedDate(filePaths: string[]): Date {
  let latestMs = 0;
  for (const filePath of filePaths) {
    try {
      const mtimeMs = fs.statSync(filePath).mtimeMs;
      if (mtimeMs > latestMs) latestMs = mtimeMs;
    } catch {
      // Ignore missing optional dependency paths.
    }
  }
  return new Date(latestMs || Date.now());
}

function collectPublicRoutes(
  dirPath: string,
  segments: string[],
  seenUrls: Set<string>,
  entries: MetadataRoute.Sitemap,
) {
  const dirEntries = fs.readdirSync(dirPath, { withFileTypes: true });
  const pageEntry = dirEntries.find(
    (entry) => entry.isFile() && PAGE_FILE_NAMES.has(entry.name),
  );

  if (pageEntry) {
    const pagePath = path.join(/*turbopackIgnore: true*/ dirPath, pageEntry.name);
    if (!isNonIndexablePage(pagePath)) {
      const routePath = segments.length === 0 ? "" : `/${segments.join("/")}`;
      const url = `${PRODUCTION_URL}${routePath}`;

      if (!seenUrls.has(url)) {
        seenUrls.add(url);
        const trackedFiles =
          segments.length === 0 ? [pagePath, ...HOME_CONTENT_DEPS] : [pagePath];

        entries.push({
          url,
          lastModified: latestModifiedDate(trackedFiles),
        });
      }
    }
  }

  for (const entry of dirEntries) {
    if (!entry.isDirectory() || isExcludedDirectory(entry.name)) continue;

    // App Router route groups `(group)` organize files without affecting URL paths.
    const isRouteGroup = entry.name.startsWith("(") && entry.name.endsWith(")");
    const nextSegments = isRouteGroup ? segments : [...segments, entry.name];
    collectPublicRoutes(
      path.join(/*turbopackIgnore: true*/ dirPath, entry.name),
      nextSegments,
      seenUrls,
      entries,
    );
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  if (fs.existsSync(APP_DIR)) {
    collectPublicRoutes(APP_DIR, [], new Set<string>(), entries);
  }
  return entries.sort((a, b) => a.url.localeCompare(b.url));
}
