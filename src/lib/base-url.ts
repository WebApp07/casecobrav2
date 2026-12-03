import { SITE_URL } from "./site";

type HeaderReader = {
  get(name: string): string | null;
};

export function getBaseUrlFromHeaders(headers: HeaderReader): string {
  const forwardedHost = headers.get("x-forwarded-host");
  const host = (forwardedHost?.split(",")[0] ?? headers.get("host"))?.trim();
  const forwardedProto = headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim();

  if (!host) {
    return SITE_URL;
  }

  const isLocal =
    host.startsWith("localhost") ||
    host.startsWith("127.") ||
    host.startsWith("[::1]");

  const protocol = forwardedProto ?? (isLocal ? "http" : "https");

  return `${protocol}://${host}`.replace(/\/+$/, "");
}
