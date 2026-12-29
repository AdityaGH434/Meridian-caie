import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';

export interface SegmentedPillItem<T extends string> {
  id: T;
  label: ReactNode;
  ariaLabel?: string;
  title?: string;
  buttonClassName?: string;
}

interface LiquidGlassSegmentedControlProps<T extends string> {
  items: ReadonlyArray<SegmentedPillItem<T>>;
  value: T | null;
  onChange: (id: T) => void;
  as?: 'nav' | 'div';
  ariaLabel: string;
  role?: string;
  ariaMode?: 'current' | 'pressed' | 'tab';
  trackClassName?: string;
  buttonClassName?: string;
  wrapRows?: boolean;
}

interface MeasuredRect<T extends string> {
  id: T;
  x: number;
  y: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function LiquidGlassSegmentedControl<T extends string>({
  items,
  value,
  onChange,
  as = 'div',
  ariaLabel,
  role,
  ariaMode = 'tab',
  trackClassName = '',
  buttonClassName = '',
  wrapRows = false,
}: LiquidGlassSegmentedControlProps<T>) {
  const trackRef = useRef<HTMLElement | null>(null);
  const lensRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<Map<T, HTMLButtonElement | null>>(new Map());
  const hasInitializedRef = useRef(false);
  const isPointerDownRef = useRef(false);
  const dragActivatedRef = useRef(false);
  const startCoordsRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const activePointerIdRef = useRef<number | null>(null);
  const pointerHandledRef = useRef(false);
  const pointerResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pointerResetTimerRef.current !== null) {
        window.clearTimeout(pointerResetTimerRef.current);
      }
    };
  }, []);

  const measureAllRects = useCallback((): MeasuredRect<T>[] => {
    const trackEl = trackRef.current;
    if (!trackEl || trackEl.offsetWidth === 0 || trackEl.offsetHeight === 0) {
      return [];
    }
    const trackRect = trackEl.getBoundingClientRect();
    const offsetX = trackRect.left + trackEl.clientLeft - trackEl.scrollLeft;
    const offsetY = trackRect.top + trackEl.clientTop - trackEl.scrollTop;

    const measured: MeasuredRect<T>[] = [];
    for (const item of items) {
      const btn = itemRefs.current.get(item.id);
      if (!btn) continue;
      const r = btn.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const x = r.left - offsetX;
      const y = r.top - offsetY;
      measured.push({
        id: item.id,
        x,
        y,
        width: r.width,
        height: r.height,
        centerX: x + r.width / 2,
        centerY: y + r.height / 2,
      });
    }
    return measured;
  }, [items]);

  const applyLensRect = useCallback(
    (
      rect: { x: number; y: number; width: number; height: number } | null,
      instant: boolean,
      isGliding = false
    ) => {
      const lensEl = lensRef.current;
      if (!lensEl) return;

      if (!rect) {
        lensEl.style.opacity = '0';
        return;
      }

      if (instant) {
        lensEl.style.transition = 'none';
      } else if (lensEl.style.transition === 'none') {
        lensEl.style.transition = '';
        void lensEl.offsetWidth;
      }

      lensEl.style.opacity = '1';
      const scaleStr = isGliding ? ' scale(1.04)' : '';
      lensEl.style.transform = `translate3d(${rect.x}px, ${rect.y}px, 0)${scaleStr}`;
      lensEl.style.width = `${rect.width}px`;
      lensEl.style.height = `${rect.height}px`;

      if (instant && !dragActivatedRef.current) {
        void lensEl.offsetWidth;
        lensEl.style.transition = '';
      }
    },
    []
  );

  // Sync committed value to sliding pill position without React re-renders
  useLayoutEffect(() => {
    if (isPointerDownRef.current) return;
    if (value === null) {
      hasInitializedRef.current = false;
      applyLensRect(null, true, false);
      return;
    }

    const rects = measureAllRects();
    const target = rects.find((r) => r.id === value);
    if (!target) return;

    const instant = !hasInitializedRef.current;
    applyLensRect(target, instant, false);
    hasInitializedRef.current = true;
  }, [applyLensRect, measureAllRects, value]);

  // Keep sliding pill locked on resize / responsive breakpoint switches / font load
  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(() => {
      if (isPointerDownRef.current || value === null) return;
      const rects = measureAllRects();
      const target = rects.find((r) => r.id === value);
      if (!target) return;
      applyLensRect(target, true, false);
      hasInitializedRef.current = true;
    });

    ro.observe(trackEl);
    for (const item of items) {
      const btn = itemRefs.current.get(item.id);
      if (btn) ro.observe(btn);
    }
    return () => ro.disconnect();
  }, [applyLensRect, items, measureAllRects, value]);

  const toTrackCoords = useCallback((clientX: number, clientY: number) => {
    const trackEl = trackRef.current;
    if (!trackEl) return { px: 0, py: 0 };
    const trackRect = trackEl.getBoundingClientRect();
    return {
      px: clientX - trackRect.left - trackEl.clientLeft + trackEl.scrollLeft,
      py: clientY - trackRect.top - trackEl.clientTop + trackEl.scrollTop,
    };
  }, []);

  const resolveRowAndTargets = useCallback(
    (rects: MeasuredRect<T>[], px: number, py: number) => {
      const rows: Array<{ avgY: number; items: MeasuredRect<T>[] }> = [];
      for (const rect of rects) {
        const existingRow = rows.find(
          (row) => Math.abs(row.avgY - rect.centerY) < Math.max(14, rect.height * 0.6)
        );
        if (existingRow) {
          existingRow.items.push(rect);
          existingRow.avgY =
            existingRow.items.reduce((acc, r) => acc + r.centerY, 0) /
            existingRow.items.length;
        } else {
          rows.push({ avgY: rect.centerY, items: [rect] });
        }
      }

      let activeRow = rows[0];
      if (rows.length > 1) {
        let bestRowDist = Infinity;
        for (const row of rows) {
          const dist = Math.abs(py - row.avgY);
          if (dist < bestRowDist) {
            bestRowDist = dist;
            activeRow = row;
          }
        }
      }

      const sortedRow = [...activeRow.items].sort((a, b) => a.x - b.x);

      let hit =
        sortedRow.find((r) => px >= r.x && px <= r.x + r.width) ?? sortedRow[0];
      if (!sortedRow.some((r) => px >= r.x && px <= r.x + r.width)) {
        let bestDist = Infinity;
        for (const r of sortedRow) {
          const dist = Math.abs(px - r.centerX);
          if (dist < bestDist) {
            bestDist = dist;
            hit = r;
          }
        }
      }

      let interp = hit;
      if (sortedRow.length >= 2) {
        const clampedX = clamp(
          px,
          sortedRow[0].centerX,
          sortedRow[sortedRow.length - 1].centerX
        );
        let leftRect = sortedRow[0];
        let rightRect = sortedRow[sortedRow.length - 1];
        for (let i = 0; i < sortedRow.length - 1; i++) {
          if (
            clampedX >= sortedRow[i].centerX &&
            clampedX <= sortedRow[i + 1].centerX
          ) {
            leftRect = sortedRow[i];
            rightRect = sortedRow[i + 1];
            break;
          }
        }
        const span = rightRect.centerX - leftRect.centerX;
        const t = span > 0 ? clamp((clampedX - leftRect.centerX) / span, 0, 1) : 0;
        interp = {
          id: hit.id,
          x: lerp(leftRect.x, rightRect.x, t),
          y: lerp(leftRect.y, rightRect.y, t),
          width: lerp(leftRect.width, rightRect.width, t),
          height: lerp(leftRect.height, rightRect.height, t),
          centerX: clampedX,
          centerY: lerp(leftRect.centerY, rightRect.centerY, t),
        };
      }

      return { hit, interp };
    },
    []
  );

  const handlePointerDown = useCallback((e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    pointerHandledRef.current = true;
    if (pointerResetTimerRef.current !== null) {
      window.clearTimeout(pointerResetTimerRef.current);
      pointerResetTimerRef.current = null;
    }

    isPointerDownRef.current = true;
    dragActivatedRef.current = false;
    startCoordsRef.current = { x: e.clientX, y: e.clientY };
    activePointerIdRef.current = e.pointerId;

    const rects = measureAllRects();
    const { px, py } = toTrackCoords(e.clientX, e.clientY);
    const resolved = rects.length > 0 ? resolveRowAndTargets(rects, px, py).interp : null;
    if (resolved) {
      applyLensRect(resolved, true, true);
    }

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported in synthetic events
    }
  }, [measureAllRects, resolveRowAndTargets, toTrackCoords, applyLensRect]);

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (!isPointerDownRef.current || activePointerIdRef.current !== e.pointerId) {
        return;
      }

      if (!dragActivatedRef.current) {
        const dx = e.clientX - startCoordsRef.current.x;
        const dy = e.clientY - startCoordsRef.current.y;
        if (dx * dx + dy * dy < 16) {
          return;
        }
        dragActivatedRef.current = true;
      }

      const rects = measureAllRects();
      if (rects.length === 0) return;

      const { px, py } = toTrackCoords(e.clientX, e.clientY);
      const { interp } = resolveRowAndTargets(rects, px, py);

      applyLensRect(interp, true, true);
      hasInitializedRef.current = true;
    },
    [applyLensRect, measureAllRects, resolveRowAndTargets, toTrackCoords]
  );

  const releaseCapture = useCallback((el: HTMLElement, pointerId: number) => {
    try {
      if (el.hasPointerCapture?.(pointerId)) {
        el.releasePointerCapture(pointerId);
      }
    } catch {
      // Safe no-op
    }
  }, []);

  const handlePointerUp = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (!isPointerDownRef.current || activePointerIdRef.current !== e.pointerId) {
        return;
      }
      releaseCapture(e.currentTarget, e.pointerId);

      const rects = measureAllRects();
      const { px, py } = toTrackCoords(e.clientX, e.clientY);
      const resolved =
        rects.length > 0 ? resolveRowAndTargets(rects, px, py).hit : null;

      isPointerDownRef.current = false;
      dragActivatedRef.current = false;
      activePointerIdRef.current = null;

      if (resolved) {
        applyLensRect(resolved, false, false);
        hasInitializedRef.current = true;
        if (resolved.id !== value) {
          onChange(resolved.id);
        }
      }

      pointerResetTimerRef.current = window.setTimeout(() => {
        pointerHandledRef.current = false;
        pointerResetTimerRef.current = null;
      }, 60);
    },
    [
      applyLensRect,
      measureAllRects,
      onChange,
      releaseCapture,
      resolveRowAndTargets,
      toTrackCoords,
      value,
    ]
  );

  const handlePointerCancel = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (!isPointerDownRef.current || activePointerIdRef.current !== e.pointerId) {
        return;
      }
      releaseCapture(e.currentTarget, e.pointerId);

      isPointerDownRef.current = false;
      dragActivatedRef.current = false;
      activePointerIdRef.current = null;

      if (value !== null) {
        const rects = measureAllRects();
        const committed = rects.find((r) => r.id === value) ?? null;
        applyLensRect(committed, false, false);
      } else {
        hasInitializedRef.current = false;
        applyLensRect(null, true, false);
      }

      pointerResetTimerRef.current = window.setTimeout(() => {
        pointerHandledRef.current = false;
        pointerResetTimerRef.current = null;
      }, 60);
    },
    [applyLensRect, measureAllRects, releaseCapture, value]
  );

  const handleButtonClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>, id: T) => {
      if (pointerHandledRef.current) return;
      if (e.detail === 0 || !isPointerDownRef.current) {
        if (id !== value) {
          onChange(id);
        }
      }
    },
    [onChange, value]
  );

  const handleButtonKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
      if (items.length < 2) return;
      let nextIdx: number | null = null;
      if (e.key === 'ArrowRight' || (wrapRows && e.key === 'ArrowDown')) {
        nextIdx = (idx + 1) % items.length;
      } else if (e.key === 'ArrowLeft' || (wrapRows && e.key === 'ArrowUp')) {
        nextIdx = (idx - 1 + items.length) % items.length;
      }
      if (nextIdx !== null) {
        e.preventDefault();
        const nextItem = items[nextIdx];
        const nextBtn = itemRefs.current.get(nextItem.id);
        nextBtn?.focus();
        if (nextItem.id !== value) {
          onChange(nextItem.id);
        }
      }
    },
    [items, onChange, value, wrapRows]
  );

  const sharedTrackClassName = `relative liquid-glass-pill-track select-none ${trackClassName}`;

  const content = (
    <>
      <span
        ref={lensRef}
        aria-hidden="true"
        className="liquid-glass-floating-lens pointer-events-none absolute top-0 left-0 z-0 rounded-full"
        style={{ opacity: value === null ? 0 : 1 }}
      />
      {items.map((item, idx) => {
        const committedActive = value === item.id;
        const ariaProps =
          ariaMode === 'current'
            ? { 'aria-current': committedActive ? ('page' as const) : undefined }
            : ariaMode === 'pressed'
              ? { 'aria-pressed': committedActive }
              : {
                  role: 'tab' as const,
                  'aria-selected': committedActive,
                };

        return (
          <button
            key={item.id}
            ref={(el) => {
              itemRefs.current.set(item.id, el);
            }}
            type="button"
            aria-label={item.ariaLabel}
            title={item.title}
            onClick={(e) => handleButtonClick(e, item.id)}
            onKeyDown={(e) => handleButtonKeyDown(e, idx)}
            {...ariaProps}
            className={`relative z-10 rounded-full transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${buttonClassName} ${item.buttonClassName ?? ''} ${
              committedActive
                ? 'font-semibold text-[#1D1D1F] dark:text-white'
                : 'font-medium text-[#48484A] hover:text-[#1D1D1F] dark:text-[#C7C7CC] dark:hover:text-white'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </>
  );

  if (as === 'nav') {
    return (
      <nav
        ref={(node) => {
          trackRef.current = node;
        }}
        aria-label={ariaLabel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className={sharedTrackClassName}
      >
        {content}
      </nav>
    );
  }

  return (
    <div
      ref={(node) => {
        trackRef.current = node;
      }}
      role={role}
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className={sharedTrackClassName}
    >
      {content}
    </div>
  );
}
