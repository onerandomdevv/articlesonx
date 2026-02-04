import { chromium } from "playwright";
import { validateXUrl, xReaderStyles } from "@/lib/xpdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const url = body?.url?.trim();

  if (!url) {
    return Response.json(
      { error: "Paste a public X post link to continue." },
      { status: 400 }
    );
  }

  const validation = validateXUrl(url);
  if (!validation.ok) {
    return Response.json({ error: validation.error }, { status: 400 });
  }

  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    page.setDefaultTimeout(45000);

    await page.goto(validation.url, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("article", { timeout: 20000 });

    await page.addStyleTag({ content: xReaderStyles });

    await page.evaluate(async () => {
      const images = Array.from(document.images);
      await Promise.all(
        images.map(
          (img) =>
            new Promise<void>((resolve) => {
              if (img.complete && img.naturalWidth > 0) {
                resolve();
                return;
              }
              const done = () => resolve();
              img.addEventListener("load", done, { once: true });
              img.addEventListener("error", done, { once: true });
            })
        )
      );
    });
    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
    });

    return new Response(new Uint8Array(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=\"x-post.pdf\"",
      },
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "We couldn't render that post. Try another public X link." },
      { status: 500 }
    );
  } finally {
    await browser.close();
  }
}
