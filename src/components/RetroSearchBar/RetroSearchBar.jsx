import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

export default function RetroSearchBar({
  value,
  onChange,
  onFilterClick,
  placeholder = 'search repositories, stack, tools...',
}) {
  return (
    <div className="w-full max-w-xl">
      <div className="relative flex items-center sig-surface px-3.5 py-2.5 gap-2.5 focus-within:border-[var(--sig-accent)] transition-colors">
        <Search className="w-4 h-4 text-[var(--sig-accent)] shrink-0" />
        <span className="text-xs text-[var(--sig-accent)] select-none hidden sm:inline">$</span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 min-w-0 bg-transparent border-0 outline-none text-xs sm:text-sm font-mono text-[var(--sig-text)] placeholder:text-[var(--sig-muted)]"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="p-1 rounded-[6px] text-[var(--sig-muted)] hover:text-[var(--sig-text)] cursor-pointer"
            title="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={onFilterClick}
          className="sig-chip px-2 py-1 text-[10px] hover:border-[var(--sig-accent)] cursor-pointer shrink-0"
          title="Cycle Category Filter"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Filter</span>
        </button>
      </div>
    </div>
  );
}
