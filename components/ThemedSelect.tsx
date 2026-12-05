"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";

export type ThemedSelectOption = { value: string; label: string; description?: string };
export type ThemedSelectGroup = { group: string; options: ThemedSelectOption[] };

type ThemedSelectProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options?: ThemedSelectOption[];
  groups?: ThemedSelectGroup[];
  placeholder: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  valid?: boolean;
  describedBy?: string;
  autoComplete?: string;
  onBlur?: () => void;
  /** Type-to-filter inside the menu. Default true. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Richer option cards (used for service interest). */
  variant?: "default" | "rich";
};

type FlatOption = ThemedSelectOption & { group?: string };

function normalize(value: string) {
  return value.trim().toLowerCase();
}

export function ThemedSelect({
  id,
  name,
  label,
  value,
  onChange,
  options = [],
  groups,
  placeholder,
  required,
  disabled,
  invalid,
  valid,
  describedBy,
  autoComplete,
  onBlur,
  searchable = true,
  searchPlaceholder = "Search…",
  variant = "default",
}: ThemedSelectProps) {
  const listId = useId();
  const searchId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const flat = useMemo<FlatOption[]>(() => {
    if (groups?.length) {
      return groups.flatMap((group) => group.options.map((option) => ({ ...option, group: group.group })));
    }
    return options;
  }, [groups, options]);

  const filtered = useMemo(() => {
    const needle = normalize(query);
    if (!needle) return flat;
    return flat.filter((item) => {
      const haystack = `${item.label} ${item.description ?? ""} ${item.group ?? ""}`;
      return normalize(haystack).includes(needle);
    });
  }, [flat, query]);

  const selected = flat.find((item) => item.value === value);
  const display = selected?.label ?? placeholder;

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
        setActiveIndex(-1);
        onBlur?.();
      }
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        setQuery("");
        setActiveIndex(-1);
        queueMicrotask(() => document.getElementById(id)?.focus());
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [id, onBlur, open]);

  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
    node?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open || !searchable) return;
    queueMicrotask(() => searchRef.current?.focus());
  }, [open, searchable]);

  function closeList(focusTrigger = false) {
    setOpen(false);
    setQuery("");
    setActiveIndex(-1);
    if (focusTrigger) {
      queueMicrotask(() => document.getElementById(id)?.focus());
    }
  }

  function openList(index = Math.max(0, filtered.findIndex((item) => item.value === value))) {
    if (disabled || flat.length === 0) return;
    setOpen(true);
    setActiveIndex(index >= 0 ? index : filtered.length ? 0 : -1);
  }

  function choose(next: string) {
    onChange(next);
    closeList(true);
  }

  /** Keep focus inside the widget so search blur cannot unmount options before selection. */
  function preserveFocus(event: ReactMouseEvent) {
    event.preventDefault();
  }

  function onRootBlur(event: ReactFocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget as Node | null;
    if (next && rootRef.current?.contains(next)) return;
    // Defer: option mousedown may move focus momentarily.
    queueMicrotask(() => {
      const active = document.activeElement;
      if (rootRef.current?.contains(active)) return;
      if (!open) {
        onBlur?.();
        return;
      }
      setOpen(false);
      setQuery("");
      setActiveIndex(-1);
      onBlur?.();
    });
  }

  function moveActive(delta: number) {
    if (!filtered.length) return;
    setActiveIndex((current) => {
      const base = current < 0 ? (delta > 0 ? -1 : 0) : current;
      return Math.min(filtered.length - 1, Math.max(0, base + delta));
    });
  }

  function onTriggerKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!open) openList();
      else if (event.key === "ArrowDown") moveActive(1);
      else if ((event.key === "Enter" || event.key === " ") && activeIndex >= 0 && filtered[activeIndex]) {
        choose(filtered[activeIndex].value);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) openList(filtered.length - 1);
      else moveActive(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      if (open) setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      if (open) setActiveIndex(filtered.length - 1);
    } else if (searchable && event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      if (!open) openList(0);
      setQuery((current) => current + event.key);
      setActiveIndex(0);
    }
  }

  function onSearchKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveActive(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveActive(-1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (activeIndex >= 0 && filtered[activeIndex]) choose(filtered[activeIndex].value);
      else if (filtered.length === 1) choose(filtered[0].value);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeList(true);
    }
  }

  let lastGroup = "";

  return (
    <div
      className={`themed-select${open ? " is-open" : ""}${disabled ? " is-disabled" : ""}${
        variant === "rich" ? " themed-select--rich" : ""
      }`}
      ref={rootRef}
      onBlur={onRootBlur}
    >
      <input type="hidden" name={name} value={value} required={required} autoComplete={autoComplete} />
      <button
        type="button"
        id={id}
        className={`field themed-select-trigger${invalid ? " is-invalid" : valid ? " is-valid" : ""}${
          !selected ? " is-placeholder" : ""
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        aria-required={required || undefined}
        aria-label={label}
        disabled={disabled}
        onClick={() => (open ? closeList() : openList())}
        onKeyDown={onTriggerKeyDown}
      >
        <span className="themed-select-trigger__label">
          <span className="themed-select-trigger__value">{display}</span>
          {selected?.description && variant === "rich" ? (
            <span className="themed-select-trigger__meta">{selected.description}</span>
          ) : null}
        </span>
      </button>
      {open ? (
        <div className="themed-select-panel" role="presentation">
          {searchable ? (
            <div className="themed-select-search">
              <label htmlFor={searchId} className="sr-only">
                Search {label}
              </label>
              <input
                ref={searchRef}
                id={searchId}
                type="search"
                className="themed-select-search__input"
                value={query}
                placeholder={searchPlaceholder}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                aria-controls={listId}
                aria-autocomplete="list"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onSearchKeyDown}
              />
            </div>
          ) : null}
          <ul ref={listRef} id={listId} className="themed-select-menu" role="listbox" aria-label={label} tabIndex={-1}>
            {filtered.length === 0 ? (
              <li className="themed-select-empty" role="presentation">
                No matches for “{query.trim()}”
              </li>
            ) : (
              filtered.map((item, index) => {
                const showGroup = Boolean(item.group && item.group !== lastGroup);
                if (item.group) lastGroup = item.group;
                return (
                  <li key={`${item.group ?? "flat"}-${item.value}`} role="presentation">
                    {showGroup ? (
                      <div className="themed-select-group" aria-hidden="true">
                        <span className="themed-select-group__title">{item.group}</span>
                      </div>
                    ) : null}
                    <button
                      type="button"
                      role="option"
                      data-index={index}
                      className={`themed-select-option${item.value === value ? " is-selected" : ""}${
                        index === activeIndex ? " is-active" : ""
                      }`}
                      aria-selected={item.value === value}
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseDown={preserveFocus}
                      onClick={() => choose(item.value)}
                    >
                      <span className="themed-select-option__main">
                        <span className="themed-select-option__label">{item.label}</span>
                        {item.description ? (
                          <span className="themed-select-option__desc">{item.description}</span>
                        ) : null}
                      </span>
                      {item.value === value ? <span className="themed-select-option__check" aria-hidden="true" /> : null}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
