"use client";

import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder,
}: SearchInputProps) {
  return (
    <div className="relative w-full">
      <Search
        className="absolute left-[--spacing-m] top-1/2 transform -translate-y-1/2 text-muted-foreground"
        size={20}
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full
          pl-[calc(var(--spacing-m)*3)]
          pr-[--spacing-m]
          py-[--spacing-m]
          bg-background
          border-2
          border-border
          rounded-[--radius]
          text-foreground
          u-text-body-large
          placeholder:text-muted-foreground
          focus:border-ring
          focus:outline-none
          transition-colors
        "
        autoComplete="off"
      />
    </div>
  );
}
