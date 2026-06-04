"use client";

import { FieldValues, Path, PathValue, useController } from "react-hook-form";
import { Skeleton } from "@/components/ui/skeleton";
import { IInputField } from "@/types/form.type";

export default function InputField<
  T extends FieldValues,
  Type extends "text" | "number" | "email",
>({
  labelName,
  inputType = "text" as Type,
  IconComponent,
  placeholderText,
  name,
  control,
  trigger,
  disabled,
  isRequired,
  defaultValue,
  isLoading = false,
  requiredMessage = "This field is required.",
  autoFocus = false,
  onKeyDown,
  onPaste,
  inputRef,
}: IInputField<T, Type>) {
  const { field, fieldState } = useController<T>({
    name,
    control,
    rules: isRequired ? { required: requiredMessage } : {},
    defaultValue: defaultValue as PathValue<T, Path<T>>,
  });

  const fieldId = `field-${String(name)}`;
  const errorId = `${fieldId}-error`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (inputType === "number") {
      const raw = e.target.value;
      const next = raw === "" ? null : Number(raw);
      field.onChange(next);
    } else {
      field.onChange(e.target.value);
    }
    trigger?.(field.name);
  };

  return (
    <div className="w-full">
      <div className="flex flex-col gap-1.5 w-full relative">
        {/* Label */}
        <label
          htmlFor={fieldId}
          className="text-white/70 text-xs font-semibold uppercase tracking-wider pl-1"
        >
          {labelName}
          {isRequired && !disabled && (
            <span className="text-primary-500 px-0.5 text-sm" aria-hidden="true">
              *
            </span>
          )}
        </label>

        {/* Input wrapper */}
        {isLoading ? (
          <div className="flex items-center gap-2 glass-input rounded-xl px-4 py-3">
            <Skeleton className="h-4 w-4 rounded-sm bg-white/10" />
            <Skeleton className="h-4 w-full rounded-sm bg-white/10" />
          </div>
        ) : (
          <div
            className={`glass-input flex items-center gap-2.5 rounded-xl px-4 py-3 ${
              fieldState.error ? "border-red-500/50 bg-red-500/5" : ""
            } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {IconComponent && (
              <IconComponent className="h-4 w-4 text-white/35 shrink-0" aria-hidden="true" />
            )}
            <input
              id={fieldId}
              ref={inputRef}
              className="w-full bg-transparent outline-none text-sm text-white placeholder:text-white/25 disabled:cursor-not-allowed [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              type={inputType}
              placeholder={placeholderText}
              value={field.value ?? ""}
              onChange={handleChange}
              name={field.name}
              disabled={disabled}
              aria-required={isRequired}
              aria-invalid={!!fieldState.error}
              aria-describedby={fieldState.error ? errorId : undefined}
              onWheel={(e) => e.currentTarget.blur()}
              autoFocus={autoFocus}
              onKeyDown={onKeyDown}
              onPaste={onPaste}
            />
          </div>
        )}

        {/* Error message */}
        {fieldState.error && !disabled && (
          <p
            id={errorId}
            role="alert"
            className="text-red-400 text-xs font-medium pl-1 mt-0.5"
          >
            {fieldState.error.message}
          </p>
        )}
      </div>
    </div>
  );
}
