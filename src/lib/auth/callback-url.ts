const DEFAULT_STUDENT_PATH = "/student/dashboard";
const DEFAULT_ADMIN_PATH = "/admin/dashboard";

export function getSafeCallbackUrl(
  value: unknown,
  fallback: string,
): string {
  if (typeof value !== "string") {
    return fallback;
  }

  const trimmed = value.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\")) {
    return fallback;
  }

  return trimmed;
}

export function resolvePostLoginPath(
  role: "STUDENT" | "ADMIN",
  callbackUrl?: string | null,
): string {
  const fallback = role === "ADMIN" ? DEFAULT_ADMIN_PATH : DEFAULT_STUDENT_PATH;
  const safe = getSafeCallbackUrl(callbackUrl, fallback);

  if (safe.startsWith("/admin") && role !== "ADMIN") {
    return fallback;
  }

  if ((safe.startsWith("/student") || safe.startsWith("/consultant")) && role !== "STUDENT") {
    return fallback;
  }

  return safe;
}
