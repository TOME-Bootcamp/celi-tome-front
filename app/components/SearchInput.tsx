"use client";

import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  loading?: boolean;
  disabled?: boolean;
}

export function SearchInput({
  value,
  onChange,
  placeholder,
  loading = false,
  disabled = false,
}: SearchInputProps) {
  return (
    <div className="relative w-full">
      <Search
        className={`absolute left-[--spacing-m] top-1/2 transform -translate-y-1/2 text-muted-foreground transition-colors ${
          loading ? "animate-pulse text-primary" : ""
        }`}
        size={24}
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full
          pl-[calc(var(--spacing-m)*3)]
          pr-[calc(var(--spacing-m)*2.5)]
          py-[--spacing-m]
          bg-card
          border-2
          border-border
          rounded-[--radius]
          text-foreground
          u-text-body-large
          placeholder:text-muted-foreground
          focus:border-ring
          focus:outline-none
          transition-colors
          shadow-sm
        "
        autoComplete="off"
        disabled={disabled || loading}
      />
    </div>
  );
}
