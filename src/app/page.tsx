"use client";

import { useState, type FormEvent } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (!url.trim()) {
      setStatus("error");
      setMessage("Paste a public X post link to continue.");
      return;
    }

    try {
      setStatus("loading");
      const response = await fetch("/api/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "Unable to create PDF.");
      }

      const blob = await response.blob();
      const disposition = response.headers.get("Content-Disposition");
      const fileNameMatch = disposition?.match(/filename="(.+?)"/);
      const fileName = fileNameMatch ? fileNameMatch[1] : "x-post.pdf";
      const downloadUrl = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = downloadUrl;
      anchor.download = fileName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.URL.revokeObjectURL(downloadUrl);
      setStatus("idle");
      setMessage("Your PDF is downloading.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  };

  const handleClear = () => {
    setUrl("");
    setMessage("");
    setStatus("idle");
  };

  return (
    <div className="flex min-h-screen flex-col px-6 py-12 lg:px-12">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12">
        <header className="flex items-center justify-between border-b border-[rgba(0,0,0,0.05)] pb-6">
          <div className="font-[var(--font-bebas)] text-[40px] tracking-[2px] text-[var(--ink)]">
            XPDF
          </div>
          <div className="rounded-md border border-[rgba(0,0,0,0.1)] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--ink-soft)]">
            Public X Links Only
          </div>
        </header>

        <main className="grid items-start gap-12 lg:grid-cols-12">
          <section className="flex flex-col gap-8 lg:col-span-7">
            <div className="flex flex-col gap-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.3em] text-[var(--accent)]">
                Save & Archive
              </p>
              <h1 className="font-[var(--font-bebas)] text-[clamp(48px,5vw,72px)] leading-[1.1] tracking-[0.01em] text-[var(--ink)]">
                Professional X Content Rendering.
              </h1>
              <p className="max-w-[540px] text-[17px] leading-relaxed text-[var(--ink-soft)]">
                Convert X posts, threads, and articles into high-fidelity PDFs.
                Optimized for readability, archiving, and offline access.
              </p>
            </div>

            <form
              className="grid gap-6 rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
              onSubmit={handleSubmit}
            >
              <div className="grid gap-2">
                <label
                  htmlFor="x-url"
                  className="text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--ink-soft)] opacity-60"
                >
                  Post, Thread, or Article URL
                </label>
                <input
                  id="x-url"
                  className="w-full rounded-lg border border-[rgba(0,0,0,0.12)] bg-[#fcfcfc] px-4 py-3.5 text-[15px] outline-none transition-colors focus:border-[var(--accent)]"
                  type="url"
                  placeholder="https://x.com/username/status/1234567890"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  className="flex h-[48px] flex-1 items-center justify-center rounded-lg bg-[var(--accent)] px-8 text-[15px] font-bold tracking-[0.02em] text-white shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  type="submit"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Processing..." : "Generate PDF"}
                </button>
                <button
                  className="flex h-[48px] flex-1 items-center justify-center rounded-lg border border-[rgba(0,0,0,0.15)] bg-white px-8 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-gray-50"
                  type="button"
                  onClick={handleClear}
                >
                  Clear
                </button>
              </div>

              {message ? (
                <p
                  className={`text-[14px] font-medium ${
                    status === "error" ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {message}
                </p>
              ) : null}

              <div className="grid gap-1.5 border-t border-[rgba(0,0,0,0.04)] pt-4 text-[13px] text-[var(--ink-soft)] opacity-70">
                <p>Support for all publicly viewable content.</p>
              </div>
            </form>
          </section>

          <aside className="grid gap-6 lg:col-span-5 lg:pt-2">
            <div className="grid gap-4 rounded-xl border border-[rgba(0,0,0,0.04)] bg-[rgba(0,0,0,0.02)] p-6">
              <h2 className="text-[16px] font-bold uppercase tracking-[0.05em]">
                Workflow
              </h2>
              <div className="grid gap-3 text-[14px] leading-relaxed text-[var(--ink-soft)]">
                <div className="flex gap-3">
                  <span className="font-bold text-[var(--accent)]">01.</span>
                  <span>Insert a valid X URL.</span>
                </div>
                <div className="flex gap-3">
                  <span className="font-bold text-[var(--accent)]">02.</span>
                  <span>Engine renders content with original styling.</span>
                </div>
                <div className="flex gap-3">
                  <span className="font-bold text-[var(--accent)]">03.</span>
                  <span>Automatic PDF download to your device.</span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 rounded-xl border border-[rgba(0,0,0,0.04)] bg-[rgba(0,0,0,0.02)] p-6">
              <h2 className="text-[16px] font-bold uppercase tracking-[0.05em]">
                Specifications
              </h2>
              <ul className="grid gap-2 text-[14px] text-[var(--ink-soft)]">
                <li className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                  Preserves media and threaded replies.
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                  Optimized A4 layout for digital filing.
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                  High-fidelity output (No loss in image quality).
                </li>
              </ul>
            </div>
          </aside>
        </main>

        <footer className="mt-auto border-t border-[rgba(0,0,0,0.05)] pt-8 text-[12px] font-medium tracking-wide text-[var(--ink-soft)] opacity-50">
          XPDF &copy; {new Date().getFullYear()} &bull; Professional Content
          Utility.
        </footer>
      </div>
    </div>
  );
}
