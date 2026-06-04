"use client";

import { IPasswordField } from "@/types/form.type";
import { useState } from "react";
import { FieldValues, useController } from "react-hook-form";
import { BsFillEyeSlashFill } from "react-icons/bs";
import { FaEye } from "react-icons/fa";

export default function PasswordField<T extends FieldValues>({
  labelName,
  placeholderText,
  name,
  control,
  trigger,
  disabled,
  isRequired,
  requiredMessage = "This field is required.",
}: IPasswordField<T>) {
  const [showPassword, setShowPassword] = useState(false);

  const { field, fieldState } = useController<T>({
    name,
    control,
    rules: isRequired ? { required: requiredMessage } : {},
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    field.onChange(e.target.value);
    trigger?.(field.name);
  };

  const fieldId = `field-${String(name)}`;
  const errorId = `${fieldId}-error`;

  return (
    <div className="flex flex-col gap-1.5 w-full relative">
      <label htmlFor={fieldId} className="text-white/70 text-xs font-semibold uppercase tracking-wider pl-1">
        {labelName}
        {isRequired && !disabled && (
          <span className="text-primary-500 px-0.5 text-sm" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div
        className={`glass-input flex items-center gap-2.5 rounded-xl px-4 py-3 ${
          fieldState.error ? "border-red-500/50 bg-red-500/5" : ""
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <input
          id={fieldId}
          className="w-full bg-transparent outline-none text-sm text-white placeholder:text-white/25 disabled:cursor-not-allowed"
          type={showPassword ? "text" : "password"}
          placeholder={placeholderText}
          value={field.value ?? ""}
          onChange={handleChange}
          name={field.name}
          disabled={disabled}
          aria-required={isRequired}
          aria-invalid={!!fieldState.error}
          aria-describedby={fieldState.error ? errorId : undefined}
        />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          className="text-white/35 hover:text-white/70 transition-colors cursor-pointer shrink-0"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <FaEye fontSize={16} />
          ) : (
            <BsFillEyeSlashFill fontSize={16} />
          )}
        </button>
      </div>

      {fieldState.error && !disabled && (
        <p id={errorId} role="alert" className="text-red-400 text-xs font-medium pl-1">
          {fieldState.error.message}
        </p>
      )}
    </div>
  );
}
