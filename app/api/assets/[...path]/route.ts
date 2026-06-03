import { createReadStream, existsSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";

const ROOT = process.cwd();
const ALLOWED_ROOTS = [path.join(ROOT, "assets"), path.join(ROOT, "logo")];
const MIME_TYPES: Record<string, string> = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp"
};

type RouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const params = await context.params;
  const relativePath = params.path.join("/");
  const decodedPath = decodeURIComponent(relativePath);
  const requestedPath = path.normalize(path.join(ROOT, decodedPath));
  const allowed = ALLOWED_ROOTS.some((root) => requestedPath.startsWith(root));
  const extension = path.extname(requestedPath).toLowerCase();

  if (!allowed || !MIME_TYPES[extension] || !existsSync(requestedPath)) {
    return NextResponse.json({ message: "Asset not found" }, { status: 404 });
  }

  const stream = Readable.toWeb(createReadStream(requestedPath));

  return new Response(stream as ReadableStream, {
    headers: {
      "Content-Type": MIME_TYPES[extension],
      "Cache-Control": "public, max-age=31536000, immutable"
    }
  });
}
