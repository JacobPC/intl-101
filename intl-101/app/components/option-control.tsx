"use client";

interface OptionControlBaseProps {
  label: string;
}

interface SelectControlProps extends OptionControlBaseProps {
  type: "select";
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

interface CheckboxControlProps extends OptionControlBaseProps {
  type: "checkbox";
  value: boolean;
  onChange: (value: boolean) => void;
  options?: undefined;
}

interface TextControlProps extends OptionControlBaseProps {
  type: "text";
  value: string;
  onChange: (value: string) => void;
  options?: undefined;
}

interface NumberControlProps extends OptionControlBaseProps {
  type: "number";
  value: number;
  onChange: (value: number) => void;
  options?: undefined;
}

type OptionControlProps =
  | SelectControlProps
  | CheckboxControlProps
  | TextControlProps
  | NumberControlProps;

export default function OptionControl(props: OptionControlProps) {
  const { label, type } = props;

  if (type === "select") {
    const { options, value, onChange } = props;
    return (
      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-400">
          {label}
        </label>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-border bg-zinc-800 px-4 py-2.5 text-sm text-foreground transition-all duration-200 hover:border-zinc-600 focus:border-accent focus:outline-none"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (type === "checkbox") {
    const { value, onChange } = props;
    return (
      <label className="flex cursor-pointer items-center gap-3">
        <div className="relative">
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => onChange(e.target.checked)}
            className="peer sr-only"
          />
          <div className="h-5 w-5 rounded-md border border-border bg-zinc-800 transition-all duration-200 peer-checked:border-accent peer-checked:bg-accent" />
          <svg
            className="absolute inset-0 m-auto h-3 w-3 text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <span className="text-sm text-zinc-300">{label}</span>
      </label>
    );
  }

  if (type === "text") {
    const { value, onChange } = props;
    return (
      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-400">
          {label}
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-border bg-zinc-800 px-4 py-2.5 text-sm text-foreground transition-all duration-200 hover:border-zinc-600 focus:border-accent focus:outline-none"
        />
      </div>
    );
  }

  if (type === "number") {
    const { value, onChange } = props;
    return (
      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-400">
          {label}
        </label>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full rounded-xl border border-border bg-zinc-800 px-4 py-2.5 text-sm text-foreground transition-all duration-200 hover:border-zinc-600 focus:border-accent focus:outline-none"
        />
      </div>
    );
  }

  return null;
}
