import "server-only";

import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const BILL_TYPES = new Set([
  "application/pdf",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/csv",
  "application/csv",
  "text/plain",
]);

const DRAWING_TYPES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
  "text/xml",
  "image/svg",
]);

const BILL_EXT = new Set([".pdf", ".xls", ".xlsx", ".csv"]);
const DRAWING_EXT = new Set([".pdf", ".png", ".jpg", ".jpeg", ".webp", ".svg"]);
const MAX_BILL_BYTES = 8 * 1024 * 1024;

export function uploadsRoot() {
  return path.join(process.cwd(), "uploads");
}

export function absoluteUploadPath(storagePath: string) {
  const root = uploadsRoot();
  const resolved = path.resolve(root, storagePath);
  if (!resolved.startsWith(root)) {
    throw new Error("Invalid storage path.");
  }
  return resolved;
}

function extensionFor(file: { name: string; type: string }, allowed: Set<string>) {
  const fromName = path.extname(file.name).toLowerCase();
  if (allowed.has(fromName)) return fromName;
  if (file.type === "application/pdf") return ".pdf";
  if (file.type.includes("spreadsheet")) return ".xlsx";
  if (file.type.includes("excel")) return ".xls";
  if (file.type.includes("csv") || file.type === "text/plain") return ".csv";
  if (file.type === "image/png") return ".png";
  if (file.type === "image/jpeg") return ".jpg";
  if (file.type === "image/webp") return ".webp";
  if (file.type.includes("svg")) return ".svg";
  return "";
}

function assertSize(file: File) {
  if (file.size > MAX_BILL_BYTES) {
    throw new Error("Keep each file under 8 MB.");
  }
}

export function assertBillFile(file: File) {
  const ext = extensionFor(file, BILL_EXT);
  if (!ext) {
    throw new Error("Upload a PDF, Excel, or CSV bill.");
  }
  if (file.type && !BILL_TYPES.has(file.type) && !ext) {
    throw new Error("Upload a PDF, Excel, or CSV bill.");
  }
  assertSize(file);
  return ext;
}

export function assertDrawingOrMapFile(file: File) {
  const ext = extensionFor(file, DRAWING_EXT);
  if (!ext) {
    throw new Error("Upload a PDF, PNG, JPG, WebP, or SVG file.");
  }
  if (file.type && !DRAWING_TYPES.has(file.type) && file.type !== "") {
    if (!DRAWING_EXT.has(ext)) {
      throw new Error("Upload a PDF, PNG, JPG, WebP, or SVG file.");
    }
  }
  assertSize(file);
  return ext;
}

export async function saveBillBuffer(input: {
  ownerId: string;
  projectId: string;
  originalName: string;
  buffer: Buffer;
  ext: string;
}) {
  const id = randomUUID();
  const relative = path.join(input.ownerId, input.projectId, `${id}${input.ext}`);
  const absolute = absoluteUploadPath(relative);
  await mkdir(path.dirname(absolute), { recursive: true });
  await writeFile(absolute, input.buffer);
  return relative.replaceAll("\\", "/");
}

export async function removeStoredFile(storagePath: string) {
  try {
    await unlink(absoluteUploadPath(storagePath));
  } catch {
    // File may already be gone.
  }
}

export function safeDownloadName(name: string) {
  return name.replace(/[^\w.\- ]+/g, "_").slice(0, 120) || "file";
}
