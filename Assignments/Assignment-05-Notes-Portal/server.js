/**
 * Assignment 5: Notes Portal using Node.js and Express.
 *
 * Features:
 * - Serves frontend files from public/
 * - Lists available .txt notes inside notes/ via GET /api/notes
 * - Downloads selected note via GET /download/:file
 * - Validates filenames strictly and prevents directory/path traversal
 */

const express = require("express");
const fs = require("node:fs").promises;
const path = require("node:path");

const PORT = Number(process.env.PORT || 5105);
const NOTES_DIR = path.resolve(__dirname, "notes");
const PUBLIC_DIR = path.join(__dirname, "public");

// Allow only safe simple filenames ending in .txt (no slashes, spaces, or "..")
const SAFE_FILENAME_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9._-]*\.txt$/;

// Validate and resolve a note path strictly inside NOTES_DIR
function resolveSafeNotePath(requestedFile, notesDir = NOTES_DIR) {
  const file = String(requestedFile || "");

  if (
    !SAFE_FILENAME_PATTERN.test(file) ||
    file.includes("..") ||
    path.basename(file) !== file
  ) {
    return null;
  }

  const baseDir = path.resolve(notesDir);
  const resolved = path.resolve(baseDir, file);
  if (!resolved.startsWith(baseDir + path.sep)) {
    return null;
  }

  return resolved;
}

// Convert filename like "fsd-overview.txt" -> "Fsd Overview"
function formatTitle(fileName) {
  return fileName
    .replace(/\.txt$/i, "")
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function createNotesApp(notesDir = NOTES_DIR) {
  const app = express();
  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    next();
  });
  app.use(express.static(PUBLIC_DIR));

  app.get("/health", (req, res) => {
    res.status(200).json({ success: true, status: "ok", service: "notes-portal" });
  });

  // GET /api/notes/:file — Safe JSON preview of a .txt note
  app.get("/api/notes/:file", async (req, res, next) => {
    try {
      const requested = req.params.file;
      const safePath = resolveSafeNotePath(requested, notesDir);
      if (!safePath) {
        return res.status(400).json({
          success: false,
          error: "Invalid filename. Only valid .txt note files inside the notes folder are allowed.",
        });
      }

      let content;
      try {
        content = await fs.readFile(safePath, "utf8");
      } catch (err) {
        if (err.code === "ENOENT") {
          return res.status(404).json({
            success: false,
            error: `Note file "${requested}" was not found.`,
          });
        }
        throw err;
      }

      return res.status(200).json({
        success: true,
        file: requested,
        title: formatTitle(requested),
        content,
      });
    } catch (err) {
      return next(err);
    }
  });

  // GET /api/notes — List available .txt notes inside notesDir
  app.get("/api/notes", async (req, res, next) => {
    try {
      const entries = await fs.readdir(notesDir, { withFileTypes: true });
      const notes = [];

      for (const entry of entries) {
        if (!entry.isFile() || !SAFE_FILENAME_PATTERN.test(entry.name)) continue;
        const stats = await fs.stat(path.join(notesDir, entry.name));
        notes.push({
          file: entry.name,
          title: formatTitle(entry.name),
          sizeBytes: stats.size,
          updatedAt: stats.mtime.toISOString(),
        });
      }

      notes.sort((a, b) => a.file.localeCompare(b.file));
      return res.status(200).json({ success: true, count: notes.length, data: notes });
    } catch (err) {
      return next(err);
    }
  });

  // GET /download/:file — Safely download a .txt note
  app.get("/download/:file", async (req, res, next) => {
    try {
      const requested = req.params.file;
      const safePath = resolveSafeNotePath(requested, notesDir);

      if (!safePath) {
        return res.status(400).json({
          success: false,
          error: "Invalid filename. Only valid .txt note files inside the notes folder are allowed.",
        });
      }

      try {
        await fs.access(safePath);
      } catch {
        return res.status(404).json({
          success: false,
          error: `Note file "${requested}" was not found.`,
        });
      }

      return res.download(safePath, requested);
    } catch (err) {
      return next(err);
    }
  });

  app.use((req, res) => {
    res.status(404).json({ success: false, error: `Route ${req.method} ${req.originalUrl} not found.` });
  });

  app.use((err, req, res, next) => {
    console.error("Notes Portal error:", err.message);
    return res.status(500).json({ success: false, error: "Internal server error." });
  });

  return app;
}

if (require.main === module) {
  const app = createNotesApp(NOTES_DIR);
  app.listen(PORT, () => {
    console.log(`Notes Portal running at http://localhost:${PORT}/`);
  });
}

module.exports = { createNotesApp, resolveSafeNotePath };
