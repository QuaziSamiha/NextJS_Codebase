import { ITextArea } from "@/types/form.type";
import { FieldValues, Path, PathValue, useController } from "react-hook-form";

const TextAreaField = <T extends FieldValues>({
  labelName,
  placeholderText,
  name,
  control,
  trigger,
  rowNo = 16,
  isRequired,
  disabled,
  defaultValue,
  requiredMessage = "This field is required.",
  isLoading = false,
}: ITextArea<T>) => {
  const { field, fieldState } = useController<T>({
    name: name as Path<T>,
    control,
    rules: isRequired ? { required: requiredMessage } : {},
    defaultValue: defaultValue as PathValue<T, Path<T>>,
  });

  const fieldId = `field-${String(name)}`;
  const errorId = `${fieldId}-error`;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    field.onChange(e.target.value);
    trigger?.(field.name);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-2 w-full animate-pulse">
        <div className="h-3 w-1/3 rounded-md" style={{ background: "oklch(1 0 0 / 0.08)" }} />
        <div className="w-full h-40 rounded-xl" style={{ background: "oklch(1 0 0 / 0.06)" }} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 w-full relative">
      <label htmlFor={fieldId} className="text-white/70 text-xs font-semibold uppercase tracking-wider pl-1">
        {labelName}
        {isRequired && !disabled && (
          <span className="text-primary-500 text-sm px-0.5" aria-hidden="true">*</span>
        )}
      </label>

      <textarea
        id={fieldId}
        placeholder={placeholderText}
        disabled={disabled}
        name={field.name}
        value={field.value ?? ""}
        onChange={handleChange}
        rows={rowNo}
        aria-required={isRequired}
        aria-invalid={!!fieldState.error}
        aria-describedby={fieldState.error ? errorId : undefined}
        className="w-full resize-none rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        style={{
          background: "oklch(1 0 0 / 0.07)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: fieldState.error
            ? "1px solid oklch(0.63 0.23 20 / 0.50)"
            : "1px solid oklch(1 0 0 / 0.12)",
        }}
        onFocus={(e) => {
          e.currentTarget.style.border = "1px solid oklch(0.53 0.21 6 / 0.55)";
          e.currentTarget.style.boxShadow =
            "0 0 0 3px oklch(0.53 0.21 6 / 0.14), 0 0 20px oklch(0.53 0.21 6 / 0.10)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.border = "1px solid oklch(1 0 0 / 0.12)";
          e.currentTarget.style.boxShadow = "none";
        }}
      />

      {fieldState?.error && !disabled && (
        <p id={errorId} role="alert" className="text-red-400 text-xs font-medium pl-1">
          {fieldState.error.message}
        </p>
      )}
    </div>
  );
};

export default TextAreaField;
