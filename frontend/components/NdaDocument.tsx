import { forwardRef } from "react";
import {
  MndaData,
  Party,
  attribution,
  definedTerms,
  formatDate,
  formatYears,
  standardTerms,
} from "@/lib/mnda";

// A placeholder shown in the preview when a value has not been filled in yet.
// It is intentionally muted; in the printed document an empty value renders as
// a simple blank underline so the agreement still reads as a finished form.
function Field({ value, placeholder }: { value: string; placeholder: string }) {
  if (value.trim()) {
    return <span className="font-medium text-gray-900">{value}</span>;
  }
  return (
    <span
      className="italic text-gray-400 print:text-gray-500"
      aria-label={placeholder}
    >
      [{placeholder}]
    </span>
  );
}

const definedTermPattern = new RegExp(`(${definedTerms.join("|")})`, "g");

// Renders Standard Terms body text, emphasising the defined-term phrases that
// cross-reference the Cover Page (mirroring the source template's styling).
function ClauseBody({ text }: { text: string }) {
  const parts = text.split(definedTermPattern);
  return (
    <>
      {parts.map((part, i) =>
        definedTerms.includes(part) ? (
          <span key={i} className="font-semibold text-gray-900">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function SignatureColumn({ party, label }: { party: Party; label: string }) {
  const rows: [string, string][] = [
    ["Signature", ""],
    ["Print Name", party.signatoryName],
    ["Title", party.title],
    ["Company", party.company],
    ["Notice Address", party.noticeAddress],
    ["Date", ""],
  ];
  return (
    <div className="flex-1">
      <p className="mb-2 font-semibold uppercase tracking-wide text-gray-900">
        {label}
      </p>
      <dl className="space-y-2">
        {rows.map(([term, value]) => (
          <div key={term}>
            <dt className="text-xs uppercase tracking-wide text-gray-500">
              {term}
            </dt>
            <dd className="min-h-[1.5rem] border-b border-gray-400 pb-0.5 text-gray-900">
              {value || " "}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

interface NdaDocumentProps {
  data: MndaData;
}

// The full, formatted Mutual NDA: a filled-in Cover Page followed by the
// Standard Terms. Forwards a ref so it can be targeted for printing/PDF export.
const NdaDocument = forwardRef<HTMLDivElement, NdaDocumentProps>(
  function NdaDocument({ data }, ref) {
    const {
      party1,
      party2,
      purpose,
      effectiveDate,
      mndaTermType,
      mndaTermYears,
      confidentialityTermType,
      confidentialityTermYears,
      governingLawState,
      jurisdiction,
    } = data;

    return (
      <div
        ref={ref}
        className="mnda-document mx-auto max-w-[8.5in] bg-white px-10 py-12 font-serif text-[15px] leading-relaxed text-gray-800 print:px-0 print:py-0"
      >
        <h1 className="mb-1 text-center text-2xl font-bold text-gray-900">
          Mutual Non-Disclosure Agreement
        </h1>
        <p className="mb-8 text-center text-sm text-gray-500">Cover Page</p>

        <p className="mb-6 text-sm text-gray-600">
          This Mutual Non-Disclosure Agreement (the “MNDA”) consists of: (1)
          this Cover Page and (2) the Common Paper Mutual NDA Standard Terms
          Version 1.0 (“Standard Terms”). Any modifications of the Standard Terms
          should be made on this Cover Page, which will control over conflicts
          with the Standard Terms.
        </p>

        <CoverSection title="Parties">
          <div className="flex flex-col gap-4 sm:flex-row">
            <PartySummary label="Party 1" party={party1} />
            <PartySummary label="Party 2" party={party2} />
          </div>
        </CoverSection>

        <CoverSection title="Purpose" hint="How Confidential Information may be used">
          <Field value={purpose} placeholder="Describe the purpose" />
        </CoverSection>

        <CoverSection title="Effective Date">
          <Field
            value={formatDate(effectiveDate)}
            placeholder="Select the effective date"
          />
        </CoverSection>

        <CoverSection title="MNDA Term" hint="The length of this MNDA">
          {mndaTermType === "expires" ? (
            <span>
              Expires{" "}
              <span className="font-medium text-gray-900">
                {formatYears(mndaTermYears)}
              </span>{" "}
              from the Effective Date.
            </span>
          ) : (
            <span>
              Continues until terminated in accordance with the terms of the
              MNDA.
            </span>
          )}
        </CoverSection>

        <CoverSection
          title="Term of Confidentiality"
          hint="How long Confidential Information is protected"
        >
          {confidentialityTermType === "years" ? (
            <span>
              <span className="font-medium text-gray-900">
                {formatYears(confidentialityTermYears)}
              </span>{" "}
              from the Effective Date, but in the case of trade secrets until
              the Confidential Information is no longer considered a trade secret
              under applicable laws.
            </span>
          ) : (
            <span>In perpetuity.</span>
          )}
        </CoverSection>

        <CoverSection title="Governing Law & Jurisdiction">
          <p>
            Governing Law:{" "}
            <Field value={governingLawState} placeholder="Fill in state" />
          </p>
          <p className="mt-1">
            Jurisdiction:{" "}
            <Field
              value={jurisdiction}
              placeholder="Fill in city or county and state"
            />
          </p>
        </CoverSection>

        <CoverSection title="Signatures">
          <p className="mb-4 text-sm text-gray-600">
            By signing this Cover Page, each party agrees to enter into this
            MNDA as of the Effective Date.
          </p>
          <div className="flex flex-col gap-8 sm:flex-row">
            <SignatureColumn party={party1} label="Party 1" />
            <SignatureColumn party={party2} label="Party 2" />
          </div>
        </CoverSection>

        {/* Standard Terms begin on a new page when printed. */}
        <div className="mt-12 break-before-page border-t border-gray-300 pt-8">
          <h2 className="mb-6 text-center text-xl font-bold text-gray-900">
            Standard Terms
          </h2>
          <ol className="space-y-4">
            {standardTerms.map((clause, i) => (
              <li
                key={clause.title}
                className="flex gap-2 break-inside-avoid text-justify"
              >
                <span className="shrink-0 font-bold text-gray-900">
                  {i + 1}.
                </span>
                <div>
                  <span className="font-bold text-gray-900">
                    {clause.title}.
                  </span>{" "}
                  <ClauseBody text={clause.body} />
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-xs text-gray-500">{attribution}</p>
        </div>
      </div>
    );
  },
);

function CoverSection({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-6 break-inside-avoid">
      <h3 className="text-base font-bold text-gray-900">{title}</h3>
      {hint && <p className="mb-1 text-xs italic text-gray-500">{hint}</p>}
      <div className="mt-1 text-gray-800">{children}</div>
    </section>
  );
}

function PartySummary({ label, party }: { label: string; party: Party }) {
  return (
    <div className="flex-1">
      <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
      <p className="text-lg">
        <Field value={party.company} placeholder="Company name" />
      </p>
    </div>
  );
}

export default NdaDocument;
