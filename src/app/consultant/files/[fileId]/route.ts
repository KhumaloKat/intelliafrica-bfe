import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { absoluteUploadPath, safeDownloadName } from "@/lib/consultant/files";
import { prisma } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ fileId: string }> },
) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "STUDENT") {
    return NextResponse.redirect(new URL("/login", process.env.AUTH_URL ?? "http://localhost:3001"));
  }

  const { fileId } = await params;
  const file = await prisma.projectFile.findFirst({
    where: {
      id: fileId,
      project: { ownerId: session.user.id },
    },
  });
  if (!file) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const buffer = await readFile(absoluteUploadPath(file.storagePath));
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": file.mimeType || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${safeDownloadName(file.originalName)}"`,
      },
    });
  } catch {
    return new NextResponse("File missing", { status: 404 });
  }
}
