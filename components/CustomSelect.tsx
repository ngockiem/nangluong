'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  label?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  className?: string;
  triggerBgClass?: string;
}

export function CustomSelect({
  id,
  label,
  value,
  options,
  onChange,
  className = '',
  triggerBgClass = 'bg-surface-container-lowest',
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative flex flex-col gap-gutter-xs ${className}`}>
      {label && (
        <span
          id={id ? `${id}-label` : undefined}
          className="font-label text-label-md text-deep-navy"
        >
          {label}
        </span>
      )}
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={label && id ? `${id}-label ${id}` : undefined}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full px-gutter-md py-2.5 rounded border text-left flex items-center justify-between gap-2 font-body text-body-md text-deep-navy transition-colors duration-150 outline-none cursor-pointer ${triggerBgClass} ${
          open
            ? 'border-energy-blue ring-1 ring-energy-blue'
            : 'border-outline-variant hover:border-energy-blue'
        }`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <ChevronDown
          className={`w-4 h-4 text-outline shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-energy-blue' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
            className="absolute left-0 right-0 top-full mt-1.5 z-40 rounded border border-outline-variant bg-surface-container-lowest shadow-lg py-1 max-h-64 overflow-y-auto"
          >
            {options.map((opt) => {
              const selected = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full px-gutter-md py-2.5 text-left font-body text-body-md flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-primary-container/60 text-on-primary-container font-medium'
                        : 'text-deep-navy hover:bg-surface'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {selected && (
                      <Check
                        className="w-4 h-4 text-energy-blue shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
