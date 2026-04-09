declare module "pdf2json" {
  import { EventEmitter } from "events";

  interface TextRun {
    T?: string;
    S?: number;
    TS?: number[];
  }

  interface TextBlock {
    R?: TextRun[];
    x?: number;
    y?: number;
    w?: number;
    sw?: number;
    A?: string;
  }

  interface Page {
    Texts?: TextBlock[];
    Width?: number;
    Height?: number;
    HLines?: unknown[];
    VLines?: unknown[];
    Fields?: unknown[];
    Boxsets?: unknown[];
  }

  interface PDFData {
    Pages?: Page[];
  }

  class PDFParser extends EventEmitter {
    constructor(context?: unknown, verbosity?: boolean | number);
    parseBuffer(buffer: Buffer): void;
    on(event: "pdfParser_dataReady", listener: (data: PDFData) => void): this;
    on(event: "pdfParser_dataError", listener: (err: Error) => void): this;
    on(event: string, listener: (...args: unknown[]) => void): this;
  }

  export = PDFParser;
}
