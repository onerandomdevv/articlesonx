# XPDF | Save X Posts to PDF

XPDF is a simple, elegant tool that allows you to turn any public X (formerly Twitter) post, thread, or article into a beautifully styled PDF. It preserves images and layout for offline reading or archiving.

## Features

- **High Fidelity**: Renders posts exactly as they appear on X.
- **Support**: Works with X posts, threads, and articles.
- **Optimized for PDF**: Generates A4 PDFs optimized for readability.
- **Fast and Clean**: Focuses on content, removing navigation and sidebars.

## Tech Stack

- [Next.js](https://nextjs.org) - React Framework
- [Playwright](https://playwright.dev/) - Browser automation for rendering
- [Tailwind CSS](https://tailwindcss.com/) - Styling

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

1. Paste a public X post, thread, or article URL.
2. Click **Generate PDF**.
3. Wait for the browser to render and download your PDF.

## Note

This tool only supports **public** X content.
