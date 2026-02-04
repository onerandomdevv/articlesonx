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
        error instanceof Error ? error.message : "Something went wrong."
      );
    }
  };

  const handleClear = () => {
    setUrl("");
    setMessage("");
    setStatus("idle");
  };

  return (
    <div className="flex min-h-screen flex-col px-[clamp(20px,4vw,56px)] pb-12 pt-10 max-[380px]:px-4">
      <div className="mx-auto flex w-full max-w-[1100px] flex-1 flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="font-[var(--font-bebas)] text-[34px] tracking-[2px] max-[320px]:text-[24px]">
            XPDF
          </div>
          <div className="rounded-full bg-[rgba(14,15,20,0.08)] px-3.5 py-2 text-[12px] uppercase tracking-[0.08em] max-[320px]:px-2.5 max-[320px]:text-[11px]">
            Public X links only
          </div>
        </header>

        <main className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <section className="flex flex-col gap-5 animate-float-in">
            <p className="text-[13px] uppercase tracking-[0.28em] text-[var(--ink-soft)]">
              Save posts offline
            </p>
            <h1 className="font-[var(--font-bebas)] text-[clamp(44px,7vw,86px)] leading-[0.94] tracking-[1px]">
              Turn any public X post into a PDF.
            </h1>
            <p className="max-w-[520px] text-[16px] text-[var(--ink-soft)] sm:text-[18px]">
              Paste an X post, thread, or article link and we&apos;ll render it
              exactly as it looks on X, images and styling included. Perfect for
              reading later or keeping a personal archive.
            </p>

            <form
              className="grid gap-4 rounded-[22px] border border-[rgba(15,16,22,0.1)] bg-[rgba(255,255,255,0.76)] p-5 shadow-[0_28px_70px_rgba(14,15,20,0.14)] backdrop-blur-[14px]"
              onSubmit={handleSubmit}
            >
              <label
                htmlFor="x-url"
                className="text-[12px] uppercase tracking-[0.22em] text-[var(--ink-soft)]"
              >
                X post, thread, or article URL
              </label>
              <input
                id="x-url"
                className="w-full rounded-[14px] border border-[rgba(14,15,20,0.18)] px-4 py-3 text-[14px] outline-none transition focus:border-[rgba(255,122,89,0.7)] focus:shadow-[0_0_0_4px_rgba(255,122,89,0.15)] sm:text-[15px]"
                type="url"
                placeholder="https://x.com/username/status/1234567890"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
              />
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  className="min-h-[44px] flex-1 rounded-[16px] bg-[linear-gradient(120deg,var(--accent),var(--accent-strong))] px-5 py-3 text-[14px] font-semibold tracking-[0.02em] text-white shadow-[0_0_0_1px_rgba(255,122,89,0.25),0_18px_40px_rgba(255,122,89,0.24)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none sm:text-[15px]"
                  type="submit"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Rendering PDF..." : "Generate PDF"}
                </button>
                <button
                  className="min-h-[44px] flex-1 rounded-[16px] border border-[rgba(14,15,20,0.2)] bg-white/70 px-5 py-3 text-[14px] font-semibold text-[var(--ink)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.8)] sm:text-[15px]"
                  type="button"
                  onClick={handleClear}
                >
                  Clear
                </button>
              </div>
              {message ? (
                <p
                  className={`text-[14px] ${
                    status === "error" ? "text-[#c43324]" : "text-[var(--ink-soft)]"
                  }`}
                >
                  {message}
                </p>
              ) : null}
              <div className="grid gap-2 text-[12px] text-[var(--ink-soft)] sm:text-[13px]">
                <p>Example: https://x.com/elonmusk/status/1234567890</p>
                <p>
                  We only support publicly viewable X posts, threads, and
                  articles.
                </p>
              </div>
            </form>
          </section>

          <aside className="grid gap-4">
            <div className="grid gap-3 rounded-[20px] border border-[rgba(14,15,20,0.08)] bg-[rgba(255,255,255,0.92)] p-5 shadow-[0_20px_40px_rgba(14,15,20,0.08)] animate-float-in">
              <p className="text-[18px] font-semibold">How it works</p>
              <div className="grid gap-2 text-[14px] text-[var(--ink-soft)]">
                <span>1. Paste a public X post, thread, or article link.</span>
                <span>2. We render the content with images and styling.</span>
                <span>3. Download a clean PDF to your phone.</span>
              </div>
            </div>
            <div className="grid gap-3 rounded-[20px] border border-[rgba(14,15,20,0.08)] bg-[rgba(255,255,255,0.92)] p-5 shadow-[0_20px_40px_rgba(14,15,20,0.08)] animate-float-in">
              <p className="text-[18px] font-semibold">What&apos;s included</p>
              <div className="grid gap-2 text-[14px] text-[var(--ink-soft)]">
                <span>Post text, images, and layout.</span>
                <span>Threaded replies in-view (when public).</span>
                <span>A4 PDF optimized for offline reading.</span>
              </div>
            </div>
          </aside>
        </main>

        <footer className="mt-auto text-[12px] text-[var(--ink-soft)]">
          Built for personal use with public content only.
        </footer>
      </div>
    </div>
  );
}
