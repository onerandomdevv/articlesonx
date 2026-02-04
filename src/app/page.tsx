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
    <div className="page">
      <header className="topbar">
        <div className="brand">XPDF</div>
        <div className="pill">Public X links only</div>
      </header>

      <main className="hero">
        <section className="pitch">
          <p className="eyebrow">Save posts offline</p>
          <h1 className="headline">Turn any public X post into a PDF.</h1>
          <p className="lede">
            Paste an X post, thread, or article link and we&apos;ll render it
            exactly as it looks on X, images and styling included. Perfect for
            reading later or keeping a personal archive.
          </p>

          <form className="form" onSubmit={handleSubmit}>
            <label htmlFor="x-url">X post, thread, or article URL</label>
            <input
              id="x-url"
              className="input"
              type="url"
              placeholder="https://x.com/username/status/1234567890"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
            />
            <div className="actions">
              <button className="button" type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Rendering PDF..." : "Generate PDF"}
              </button>
              <button className="ghost" type="button" onClick={handleClear}>
                Clear
              </button>
            </div>
            {message ? (
              <p className={`message ${status === "error" ? "error" : ""}`}>
                {message}
              </p>
            ) : null}
          </form>

          <div className="hints">
            <p>Example: https://x.com/elonmusk/status/1234567890</p>
            <p>We only support publicly viewable X posts, threads, and articles.</p>
          </div>
        </section>

        <aside className="panel">
          <div className="panel-card">
            <p className="panel-title">How it works</p>
            <div className="panel-list">
              <span>1. Paste a public X post, thread, or article link.</span>
              <span>2. We render the content with images and styling.</span>
              <span>3. Download a clean PDF to your phone.</span>
            </div>
          </div>
          <div className="panel-card">
            <p className="panel-title">What&apos;s included</p>
            <div className="panel-list">
              <span>Post text, images, and layout.</span>
              <span>Threaded replies in-view (when public).</span>
              <span>A4 PDF optimized for offline reading.</span>
            </div>
          </div>
        </aside>
      </main>

      <footer className="footer">
        Built for personal use with public content only.
      </footer>
    </div>
  );
}
