/**
 * Normalizes a user-provided URL into a safe, embed-friendly http(s) URL.
 * Automatically converts standard Spotify and YouTube links to embed URLs.
 */
export function normalizeEmbedUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(
      trimmed.includes("://") ? trimmed : `https://${trimmed}`,
    );
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, "");

  // Convert open.spotify.com/{type}/{id} -> open.spotify.com/embed/{type}/{id}?theme=0
  if (host === "open.spotify.com" && !parsed.pathname.startsWith("/embed/")) {
    const match = parsed.pathname.match(
      /^\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode|show|artist)\/([a-zA-Z0-9]+)/,
    );
    if (match) {
      return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
    }
  }

  // Convert youtube.com/watch?v=... or youtu.be/... -> youtube.com/embed/...
  if (host === "youtube.com" || host === "m.youtube.com") {
    if (parsed.pathname === "/watch") {
      const videoId = parsed.searchParams.get("v");
      if (videoId) {
        return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`;
      }
    }
    const liveMatch = parsed.pathname.match(/^\/live\/([a-zA-Z0-9_-]+)/);
    if (liveMatch) {
      return `https://www.youtube.com/embed/${liveMatch[1]}`;
    }
  } else if (host === "youtu.be") {
    const videoId = parsed.pathname.replace(/^\/+/, "").split("/")[0];
    if (videoId) {
      return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`;
    }
  }

  return parsed.href;
}
