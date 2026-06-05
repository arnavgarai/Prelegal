"use client";

import { useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import NdaForm from "@/components/NdaForm";
import NdaDocument from "@/components/NdaDocument";
import { defaultMndaData } from "@/lib/mnda";

export default function Home() {
  const [data, setData] = useState(defaultMndaData);
  const documentRef = useRef<HTMLDivElement>(null);

  // Print the document node in an isolated context. The browser's print
  // dialog offers "Save as PDF", giving a high-quality, vector PDF download.
  const handleDownload = useReactToPrint({
    contentRef: documentRef,
    documentTitle: "Mutual-NDA",
    pageStyle: `
      @page { size: Letter; margin: 0.75in; }
      @media print {
        body {
          color-adjust: exact;
          print-color-adjust: exact;
          -webkit-print-color-adjust: exact;
        }
      }
    `,
  });

  return (
    <div className="min-h-full bg-gray-100 text-gray-900">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <div>
            <h1 className="text-lg font-semibold">Mutual NDA Builder</h1>
            <p className="text-sm text-gray-500">
              Fill in the details and download a ready-to-sign agreement.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleDownload()}
            className="shrink-0 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            Download PDF
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl items-start gap-8 px-6 py-8 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <NdaForm data={data} onChange={setData} />
        </div>

        <div className="lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="max-h-[calc(100vh-8rem)] overflow-y-auto">
              <NdaDocument ref={documentRef} data={data} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
