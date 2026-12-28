import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export const MODAL_BACKDROP_CLASS =
  'fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4';

export const MODAL_CARD_CLASS =
  'w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 shadow-2xl';

let lockCount = 0;
let savedBodyOverflow = '';
let savedHtmlOverflow = '';
let savedBodyPaddingRight = '';

/**
 * Reference-counted scroll lock that preserves background scroll position
 * across single or stacked modals without horizontal scrollbar jump.
 */
export function useModalScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active || typeof document === 'undefined') return;

    if (lockCount === 0) {
      savedBodyOverflow = document.body.style.overflow;
      savedHtmlOverflow = document.documentElement.style.overflow;
      savedBodyPaddingRight = document.body.style.paddingRight;

      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        const currentPadding =
          parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
        document.body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
      }
    }
    lockCount += 1;

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        document.documentElement.style.overflow = savedHtmlOverflow;
        document.body.style.overflow = savedBodyOverflow;
        document.body.style.paddingRight = savedBodyPaddingRight;
      }
    };
  }, [active]);
}

const escapeStack: string[] = [];

/**
 * Stack-aware Escape handler so pressing Escape closes only the topmost open modal.
 */
export function useModalEscape(active: boolean, onClose: () => void): void {
  const id = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!active || typeof window === 'undefined') return;

    escapeStack.push(id);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (escapeStack[escapeStack.length - 1] !== id) return;
      e.preventDefault();
      e.stopPropagation();
      onCloseRef.current();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      const idx = escapeStack.lastIndexOf(id);
      if (idx !== -1) escapeStack.splice(idx, 1);
    };
  }, [active, id]);
}

interface ModalShellProps {
  ariaLabel: string;
  isActive?: boolean;
  onClose: () => void;
  backdropClassName?: string;
  cardClassName?: string;
  children: ReactNode;
}

/**
 * Shared portal modal wrapper with consistent frosted dark scrim,
 * responsive card sizing, reference-counted scroll lock, and
 * topmost-only Escape / backdrop dismissal.
 */
export function ModalShell({
  ariaLabel,
  isActive = true,
  onClose,
  backdropClassName,
  cardClassName,
  children,
}: ModalShellProps) {
  useModalScrollLock(isActive);
  useModalEscape(isActive, onClose);

  if (!isActive) return null;

  const content = (
    <div
      className={backdropClassName ?? MODAL_BACKDROP_CLASS}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={(e) => {
        e.stopPropagation();
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={cardClassName ?? MODAL_CARD_CLASS}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(content, document.body)
    : content;
}
