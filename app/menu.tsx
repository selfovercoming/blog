'use client';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export function Menu<Id extends string>({
  label,
  icon,
  items,
  selectedId,
  onSelect,
}: {
  label: string;
  icon: ReactNode;
  items: { id: Id; label: ReactNode; icon?: ReactNode }[];
  selectedId: Id;
  onSelect: (id: Id) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex h-10 w-8 items-center justify-center rounded-full transition-colors hover:text-gray-900 dark:hover:text-gray-100 ${
          open ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'
        }`}
      >
        {icon}
      </button>

      {open && (
        <div className="absolute right-2 top-full z-10 w-40 rounded-2xl border border-gray-200 bg-white p-1 text-sm shadow-lg dark:border-[#3a3a3a] dark:bg-[#242424]">
          {items.map((item) => (
            <button
              key={item.id}
              aria-pressed={item.id === selectedId}
              onClick={() => {
                onSelect(item.id);
                setOpen(false);
                buttonRef.current?.focus({ preventScroll: true });
              }}
              className="flex h-10 w-full items-center gap-2 rounded-xl px-2 hover:bg-gray-100 dark:hover:bg-[#313131]"
            >
              {item.icon}
              {item.label}
              {item.id === selectedId && (
                <span className="ml-auto">
                  <CheckIcon />
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// icon shapes from Lucide (ISC license)
export function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

function CheckIcon() {
  return (
    <Icon>
      <path d="M20 6 9 17l-5-5" />
    </Icon>
  );
}
