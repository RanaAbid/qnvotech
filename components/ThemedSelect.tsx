"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";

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
  searchable?: boolean;
  searchPlaceholder?: string;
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
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const onBlurRef = useRef(onBlur);
  const [open, setOpen] = useState(false);
  const [listReady, setListReady] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [panelBox, setPanelBox] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    width: number;
    maxHeight: number;
  } | null>(null);

  onBlurRef.current = onBlur;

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

  const updatePanelBox = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const gap = 6;
    const margin = 8;
    const width = Math.min(
      Math.max(rect.width, variant === "rich" ? 320 : 240),
      window.innerWidth - margin * 2,
    );
    const left = Math.min(Math.max(margin, rect.left), window.innerWidth - width - margin);
    const spaceBelow = window.innerHeight - rect.bottom - gap - margin;
    const spaceAbove = rect.top - gap - margin;
    const preferred = variant === "rich" ? 360 : 280;
    const openUp = spaceBelow < Math.min(preferred, 220) && spaceAbove > spaceBelow;
    const available = Math.max(160, openUp ? spaceAbove : spaceBelow);
    const maxHeight = Math.min(preferred, available);
    if (openUp) {
      setPanelBox({
        bottom: Math.max(margin, window.innerHeight - rect.top + gap),
        left,
        width,
        maxHeight,
      });
      return;
    }
    setPanelBox({
      top: rect.bottom + gap,
      left,
      width,
      maxHeight,
    });
  }, [variant]);

  useLayoutEffect(() => {
    if (!open) {
      setPanelBox(null);
      return;
    }
    updatePanelBox();
    const onReposition = () => updatePanelBox();
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  }, [open, updatePanelBox]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
      setQuery("");
      setActiveIndex(-1);
      onBlurRef.current?.();
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      setQuery("");
      setActiveIndex(-1);
      queueMicrotask(() => triggerRef.current?.focus());
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
    node?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open) {
      setListReady(false);
      return;
    }
    // Paint the panel chrome first; mount the long option list on the next frame.
    const frame = window.requestAnimationFrame(() => setListReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open || !searchable) return;
    const frame = window.requestAnimationFrame(() => searchRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open, searchable]);

  function closeList(focusTrigger = false) {
    setOpen(false);
    setQuery("");
    setActiveIndex(-1);
    if (focusTrigger) queueMicrotask(() => triggerRef.current?.focus());
  }

  function openList(index = Math.max(0, filtered.findIndex((item) => item.value === value))) {
    if (disabled || flat.length === 0) return;
    // Measure before paint so the portal mounts on the first open frame.
    updatePanelBox();
    setOpen(true);
    setActiveIndex(index >= 0 ? index : filtered.length ? 0 : -1);
  }

  function choose(next: string) {
    onChange(next);
    closeList(true);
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
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActiveIndex(filtered.length - 1);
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

  const panel =
    open && panelBox
      ? createPortal(
          <div
            ref={panelRef}
            className={`themed-select-panel themed-select-panel--portal${
              variant === "rich" ? " themed-select-panel--rich" : ""
            }`}
            style={{
              top: panelBox.top,
              bottom: panelBox.bottom,
              left: panelBox.left,
              width: panelBox.width,
              maxHeight: panelBox.maxHeight,
            }}
            role="presentation"
          >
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
              {!listReady ? (
                <li className="themed-select-empty" role="presentation">
                  Loading options…
                </li>
              ) : filtered.length === 0 ? (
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
                        onPointerDown={(event) => {
                          // Select on pointerdown so touch / preventDefault never eats the click.
                          if (event.button !== 0) return;
                          event.preventDefault();
                          event.stopPropagation();
                          choose(item.value);
                        }}
                      >
                        <span className="themed-select-option__main">
                          <span className="themed-select-option__label">{item.label}</span>
                          {item.description ? (
                            <span className="themed-select-option__desc">{item.description}</span>
                          ) : null}
                        </span>
                        {item.value === value ? (
                          <span className="themed-select-option__check" aria-hidden="true" />
                        ) : null}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </div>,
          document.body,
        )
      : null;

  return (
    <div
      className={`themed-select${open ? " is-open" : ""}${disabled ? " is-disabled" : ""}${
        variant === "rich" ? " themed-select--rich" : ""
      }`}
      ref={rootRef}
    >
      <input type="hidden" name={name} value={value} autoComplete={autoComplete} />
      <button
        ref={triggerRef}
        type="button"
        id={id}
        className={`field themed-select-trigger${invalid ? " is-invalid" : valid ? " is-valid" : ""}${
          !selected ? " is-placeholder" : ""
        }`}
        role="combobox"
        aria-haspopup="listbox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        aria-required={required || undefined}
        aria-label={label}
        disabled={disabled}
        onClick={() => (open ? closeList() : openList())}
        onKeyDown={onTriggerKeyDown}
        onBlur={() => {
          queueMicrotask(() => {
            const active = document.activeElement;
            if (rootRef.current?.contains(active) || panelRef.current?.contains(active)) return;
            if (open) {
              setOpen(false);
              setQuery("");
              setActiveIndex(-1);
            }
            onBlurRef.current?.();
          });
        }}
      >
        <span className="themed-select-trigger__label">
          <span className="themed-select-trigger__value">{display}</span>
          {selected?.description && variant === "rich" ? (
            <span className="themed-select-trigger__meta">{selected.description}</span>
          ) : null}
        </span>
      </button>
      {panel}
    </div>
  );
}
