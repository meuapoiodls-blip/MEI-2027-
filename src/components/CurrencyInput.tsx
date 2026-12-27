import { useId } from 'react';
import { formatBRLInputValue, parseMaskedBRL } from '../utils/formatters';

interface CurrencyInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  helperText?: string;
  id?: string;
  placeholder?: string;
}

export function CurrencyInput({
  label,
  value,
  onChange,
  helperText,
  id,
  placeholder = '0,00',
}: CurrencyInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-slate-800"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 text-sm font-medium text-slate-500 select-none"
        >
          R$
        </span>
        <input
          id={inputId}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={formatBRLInputValue(value)}
          onChange={(e) => onChange(parseMaskedBRL(e.target.value))}
          onFocus={(e) => e.target.select()}
          placeholder={placeholder}
          aria-describedby={helperText ? helperId : undefined}
          className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white pl-10 pr-3.5 text-base font-medium text-slate-900 tabular-nums transition-colors placeholder:text-slate-400 hover:border-slate-400 focus:border-[#1D63FF] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/20"
        />
      </div>
      {helperText && (
        <p id={helperId} className="text-xs text-slate-500">
          {helperText}
        </p>
      )}
    </div>
  );
}
