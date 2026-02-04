export const allowedHosts = new Set([
  "x.com",
  "twitter.com",
  "www.x.com",
  "www.twitter.com",
]);

export type XUrlKind = "status" | "article";

export const validateXUrl = (rawUrl: string) => {
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    return { ok: false, error: "That doesn't look like a valid URL." } as const;
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    return { ok: false, error: "URL must start with http or https." } as const;
  }

  if (!allowedHosts.has(parsedUrl.hostname)) {
    return {
      ok: false,
      error: "Only X (x.com) links are supported for now.",
    } as const;
  }

  const path = parsedUrl.pathname;
  parsedUrl.search = "";
  parsedUrl.hash = "";
  const normalized = parsedUrl.toString();

  if (path.startsWith("/i/article/")) {
    return { ok: true, url: normalized, kind: "article" } as const;
  }

  if (path.includes("/status/")) {
    return { ok: true, url: normalized, kind: "status" } as const;
  }

  return { ok: true, url: normalized, kind: "status" } as const;
};

export const xReaderStyles = `
  header, nav, [data-testid="sidebarColumn"], [data-testid="primaryColumn"] > div > div:first-child {
    display: none !important;
  }
  [data-testid="logged_out_prompt"],
  [data-testid="xPromotionDialog"],
  [data-testid="LoginModal"],
  [role="dialog"],
  [aria-label="Sign in"],
  [aria-label="Log in"],
  [data-testid="toast"],
  [data-testid="mask"] {
    display: none !important;
  }
  body {
    background: white !important;
  }
  main {
    max-width: 760px !important;
    margin: 0 auto !important;
    padding: 24px 0 !important;
  }
  article {
    border: none !important;
    box-shadow: none !important;
  }
`;
