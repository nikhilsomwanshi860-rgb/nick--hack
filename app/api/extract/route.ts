import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const ext = file.name.split(".").pop()?.toLowerCase();
    const buffer = Buffer.from(await file.arrayBuffer());

    if (ext === "txt") {
      return NextResponse.json({ text: buffer.toString("utf-8") });
    }

    if (ext === "pdf") {
      const PDFParser = (await import("pdf2json")).default;
      const text = await new Promise<string>((resolve, reject) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const parser = new (PDFParser as any)(null, true);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        parser.on("pdfParser_dataReady", (pdfData: any) => {
          try {
            const pages: unknown[] = pdfData?.Pages ?? [];
            const allText = (pages as Array<{ Texts?: Array<{ R?: Array<{ T?: string }> }> }>)
              .map((page) =>
                (page.Texts ?? [])
                  .map((t) =>
                    (t.R ?? [])
                      .map((r) => decodeURIComponent(r.T ?? ""))
                      .join("")
                  )
                  .join(" ")
              )
              .join("\n");
            resolve(allText.trim());
          } catch (e) {
            reject(e);
          }
        });
        parser.on("pdfParser_dataError", reject);
        parser.parseBuffer(buffer);
      });
      return NextResponse.json({ text });
    }

    if (ext === "docx") {
      const mammoth = await import("mammoth");
      const result = await mammoth.extractRawText({ buffer });
      return NextResponse.json({ text: result.value.trim() });
    }

    return NextResponse.json({ error: "Unsupported file type. Use .pdf, .docx, or .txt" }, { status: 400 });
  } catch (err) {
    console.error("[extract] error:", err);
    return NextResponse.json({ error: "Failed to extract text from file" }, { status: 500 });
  }
}
