import { useId } from 'react';
import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

interface BaseFieldProps {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

interface TextInputProps
  extends BaseFieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id?: string;
}

export function TextInput({
  label,
  error,
  hint,
  required,
  id,
  className = '',
  ...rest
}: TextInputProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const descId = error ? `${fieldId}-err` : hint ? `${fieldId}-hint` : undefined;

  return (
    <div className={`field ${className}`.trim()}>
      <label className="field__label" htmlFor={fieldId}>
        {label}
        {required ? (
          <span className="field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <input
        id={fieldId}
        className="field__control"
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={descId}
        {...rest}
      />
      {error ? (
        <span id={`${fieldId}-err`} className="field__error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span id={`${fieldId}-hint`} className="field__hint">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

interface SelectOption {
  value: string;
  label: string;
}

interface SelectInputProps
  extends BaseFieldProps,
    Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  id?: string;
  options: SelectOption[];
}

export function SelectInput({
  label,
  error,
  hint,
  required,
  id,
  options,
  className = '',
  ...rest
}: SelectInputProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const descId = error ? `${fieldId}-err` : hint ? `${fieldId}-hint` : undefined;

  return (
    <div className={`field ${className}`.trim()}>
      <label className="field__label" htmlFor={fieldId}>
        {label}
        {required ? (
          <span className="field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <select
        id={fieldId}
        className="field__control"
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={descId}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error ? (
        <span id={`${fieldId}-err`} className="field__error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span id={`${fieldId}-hint`} className="field__hint">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

interface TextareaInputProps
  extends BaseFieldProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  id?: string;
}

export function TextareaInput({
  label,
  error,
  hint,
  required,
  id,
  className = '',
  ...rest
}: TextareaInputProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const descId = error ? `${fieldId}-err` : hint ? `${fieldId}-hint` : undefined;

  return (
    <div className={`field ${className}`.trim()}>
      <label className="field__label" htmlFor={fieldId}>
        {label}
        {required ? (
          <span className="field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <textarea
        id={fieldId}
        className="field__control field__textarea"
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={descId}
        {...rest}
      />
      {error ? (
        <span id={`${fieldId}-err`} className="field__error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span id={`${fieldId}-hint`} className="field__hint">
          {hint}
        </span>
      ) : null}
    </div>
  );
}
