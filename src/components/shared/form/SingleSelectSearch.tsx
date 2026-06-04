"use client";
import { useState, useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { FieldValues, Path, PathValue, useController } from "react-hook-form";
import { Search } from "lucide-react";
import { ISingleSelectSearch } from "@/types/share-component.type";

const SingleSelectSearch = <T extends FieldValues>({
  labelName,
  name,
  options = [],
  control,
  isRequired = false,
  isLoading = false,
  defaultValue,
  isDisabled = false,
  onSelectionChange,
}: ISingleSelectSearch<T>) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController<T>({
    name: name as Path<T>,
    control,
    rules: { required: isRequired ? "This field is required" : false },
    defaultValue: defaultValue as PathValue<T, Path<T>>,
  });

  const filteredOptions = useMemo(
    () =>
      options.filter((o) =>
        o.name.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    [options, searchTerm],
  );

  return (
    <div className="w-full">
      <div className="flex flex-col gap-1.5 w-full relative">
        {/* Label */}
        <label className="text-white/70 text-xs font-semibold uppercase tracking-wider pl-1">
          {labelName}
          {isRequired && (
            <span className="text-primary-500 px-0.5 text-sm" aria-hidden="true">
              *
            </span>
          )}
        </label>

        {isLoading ? (
          <Skeleton className="w-full h-11 rounded-xl bg-white/8" />
        ) : (
          <>
            <Select
              open={isOpen}
              onOpenChange={(open) => {
                setIsOpen(open);
                if (!open) setSearchTerm("");
              }}
              value={value ? String(value) : ""}
              onValueChange={(selectedValue) => {
                onChange(selectedValue);
                if (onSelectionChange) {
                  const selectedOption = options.find(
                    (opt) => String(opt.id) === selectedValue,
                  );
                  if (selectedOption) {
                    onSelectionChange(selectedValue, selectedOption.name);
                  }
                }
              }}
            >
              <SelectTrigger
                disabled={isDisabled}
                className="glass-input min-h-11 px-4 py-2.5 text-sm text-white rounded-xl cursor-pointer data-placeholder:text-white/25"
              >
                <SelectValue placeholder={labelName} />
              </SelectTrigger>

              <SelectContent
                className="z-50 p-0 rounded-xl overflow-hidden"
                style={{
                  background: "oklch(0.11 0.022 340)",
                  backdropFilter: "blur(28px) saturate(200%)",
                  WebkitBackdropFilter: "blur(28px) saturate(200%)",
                  border: "1px solid oklch(1 0 0 / 0.10)",
                  boxShadow: "0 16px 48px oklch(0 0 0 / 0.60)",
                }}
              >
                {/* Search */}
                <div
                  className="px-3 py-2 sticky top-0 z-10"
                  style={{ borderBottom: "1px solid oklch(1 0 0 / 0.08)", background: "oklch(0 0 0 / 0.20)" }}
                >
                  <div className="relative flex items-center">
                    <Search size={14} className="absolute left-2.5 text-white/30" />
                    <input
                      type="text"
                      placeholder="Search…"
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg text-sm text-white placeholder:text-white/25 outline-none"
                      style={{ background: "oklch(1 0 0 / 0.07)" }}
                      value={searchTerm}
                      onChange={(e) => {
                        e.stopPropagation();
                        setSearchTerm(e.target.value);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      onKeyDownCapture={(e) => e.stopPropagation()}
                    />
                  </div>
                </div>

                {/* Options */}
                <div className="max-h-56 overflow-y-auto p-1" role="listbox">
                  {filteredOptions.length > 0 ? (
                    filteredOptions.map((option) => (
                      <SelectItem
                        key={option.id}
                        value={String(option.id)}
                        role="option"
                        aria-selected={String(value) === String(option.id)}
                        className={`cursor-pointer rounded-lg px-3 py-2 text-sm my-0.5 transition-colors ${
                          String(value) === String(option.id)
                            ? "text-white"
                            : "text-white/60 hover:text-white"
                        }`}
                        style={
                          String(value) === String(option.id)
                            ? { background: "oklch(0.44 0.17 5 / 0.25)" }
                            : undefined
                        }
                      >
                        {option.name}
                      </SelectItem>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-white/35 text-sm text-center">
                      No options found
                    </div>
                  )}
                </div>
              </SelectContent>
            </Select>

            {error && (
              <p className="text-red-400 text-xs font-medium pl-1 mt-0.5">
                {error.message}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default SingleSelectSearch;
