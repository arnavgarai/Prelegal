import { MndaData, Party } from "@/lib/mnda";

interface NdaFormProps {
  data: MndaData;
  onChange: (data: MndaData) => void;
}

const inputClass =
  "w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </span>
      <input
        type={type}
        className={inputClass}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function PartyFieldset({
  legend,
  party,
  onChange,
}: {
  legend: string;
  party: Party;
  onChange: (party: Party) => void;
}) {
  const update = (patch: Partial<Party>) => onChange({ ...party, ...patch });
  return (
    <fieldset className="space-y-3 rounded-lg border border-gray-200 p-4">
      <legend className="px-1 text-sm font-semibold text-gray-900">
        {legend}
      </legend>
      <TextField
        label="Company"
        value={party.company}
        onChange={(company) => update({ company })}
        placeholder="Acme, Inc."
      />
      <TextField
        label="Signatory name"
        value={party.signatoryName}
        onChange={(signatoryName) => update({ signatoryName })}
        placeholder="Jane Doe"
      />
      <TextField
        label="Title"
        value={party.title}
        onChange={(title) => update({ title })}
        placeholder="Chief Executive Officer"
      />
      <TextField
        label="Notice address"
        value={party.noticeAddress}
        onChange={(noticeAddress) => update({ noticeAddress })}
        placeholder="legal@acme.com or postal address"
      />
    </fieldset>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function NdaForm({ data, onChange }: NdaFormProps) {
  const update = (patch: Partial<MndaData>) => onChange({ ...data, ...patch });

  return (
    <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
      <Section title="Parties">
        <div className="grid gap-4 sm:grid-cols-2">
          <PartyFieldset
            legend="Party 1"
            party={data.party1}
            onChange={(party1) => update({ party1 })}
          />
          <PartyFieldset
            legend="Party 2"
            party={data.party2}
            onChange={(party2) => update({ party2 })}
          />
        </div>
      </Section>

      <Section title="Agreement details">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gray-700">
            Purpose
          </span>
          <textarea
            className={`${inputClass} min-h-[80px] resize-y`}
            value={data.purpose}
            onChange={(e) => update({ purpose: e.target.value })}
            placeholder="How Confidential Information may be used"
          />
        </label>

        <TextField
          label="Effective date"
          type="date"
          value={data.effectiveDate}
          onChange={(effectiveDate) => update({ effectiveDate })}
        />
      </Section>

      <Section title="MNDA term">
        <div className="space-y-2">
          <Radio
            name="mndaTerm"
            checked={data.mndaTermType === "expires"}
            onChange={() => update({ mndaTermType: "expires" })}
          >
            Expires
            <YearsInput
              value={data.mndaTermYears}
              disabled={data.mndaTermType !== "expires"}
              onChange={(mndaTermYears) => update({ mndaTermYears })}
            />
            from the Effective Date
          </Radio>
          <Radio
            name="mndaTerm"
            checked={data.mndaTermType === "untilTerminated"}
            onChange={() => update({ mndaTermType: "untilTerminated" })}
          >
            Continues until terminated
          </Radio>
        </div>
      </Section>

      <Section title="Term of confidentiality">
        <div className="space-y-2">
          <Radio
            name="confTerm"
            checked={data.confidentialityTermType === "years"}
            onChange={() => update({ confidentialityTermType: "years" })}
          >
            <YearsInput
              value={data.confidentialityTermYears}
              disabled={data.confidentialityTermType !== "years"}
              onChange={(confidentialityTermYears) =>
                update({ confidentialityTermYears })
              }
            />
            from the Effective Date
          </Radio>
          <Radio
            name="confTerm"
            checked={data.confidentialityTermType === "perpetuity"}
            onChange={() => update({ confidentialityTermType: "perpetuity" })}
          >
            In perpetuity
          </Radio>
        </div>
      </Section>

      <Section title="Governing law & jurisdiction">
        <TextField
          label="Governing law (state)"
          value={data.governingLawState}
          onChange={(governingLawState) => update({ governingLawState })}
          placeholder="Delaware"
        />
        <TextField
          label="Jurisdiction (city/county and state)"
          value={data.jurisdiction}
          onChange={(jurisdiction) => update({ jurisdiction })}
          placeholder="New Castle, Delaware"
        />
      </Section>
    </form>
  );
}

function Radio({
  name,
  checked,
  onChange,
  children,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-indigo-600"
      />
      {children}
    </label>
  );
}

function YearsInput({
  value,
  disabled,
  onChange,
}: {
  value: number;
  disabled: boolean;
  onChange: (value: number) => void;
}) {
  return (
    <span className="inline-flex items-center gap-1">
      <input
        type="number"
        min={1}
        disabled={disabled}
        value={value}
        // Allow the field to be emptied mid-edit (e.g. backspacing "1" before
        // typing "10"); clamp to a valid minimum only once editing ends.
        onChange={(e) => {
          if (e.target.value === "") return;
          onChange(Math.max(1, Number(e.target.value) || 1));
        }}
        onBlur={(e) => {
          if (e.target.value === "") onChange(1);
        }}
        className="w-16 rounded-md border border-gray-300 px-2 py-1 text-sm text-gray-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 disabled:bg-gray-100 disabled:text-gray-400"
      />
      <span>{value === 1 ? "year" : "years"}</span>
    </span>
  );
}
