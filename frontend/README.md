# Mutual NDA Builder

A web application for creating a Mutual Non-Disclosure Agreement (MNDA). The
user fills in the deal-specific details in a form, sees the completed agreement
rendered live alongside it, and downloads a ready-to-sign PDF.

Implements Jira issue **PREL-5**.

## How it works

A completed MNDA consists of two parts, mirroring the source templates in
[`../templates`](../templates):

- a **Cover Page** holding the deal-specific values the user fills in, and
- the **Standard Terms** (Common Paper Mutual NDA, Version 1.0) — static legal
  text incorporated by reference.

The form captures the party details, purpose, effective date, term lengths, and
governing law/jurisdiction. The preview ([`components/NdaDocument.tsx`](components/NdaDocument.tsx))
renders the filled-in Cover Page followed by the Standard Terms, updating live
as the user types. "Download PDF" prints just the document node via
[`react-to-print`](https://github.com/MatthewHerbst/react-to-print), producing a
high-quality, vector (selectable-text) PDF through the browser's "Save as PDF".

The app is fully client-side — there is no backend and no data leaves the
browser.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Page shell, form↔preview wiring, PDF download |
| `components/NdaForm.tsx` | The input form |
| `components/NdaDocument.tsx` | The rendered, printable agreement |
| `lib/mnda.ts` | Data model, defaults, and verbatim Standard Terms |

## Built with

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · react-to-print

## License

The MNDA template content is the Common Paper Mutual Non-Disclosure Agreement
(Version 1.0), free to use under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
