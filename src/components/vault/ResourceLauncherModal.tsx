import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, FileUp, X } from 'lucide-react';
import {
  buildResourceMirrorLinks,
  type PaperBankEntry,
  type PaperResourceType,
} from '../../lib/paper-bank';

interface ResourceLauncherModalProps {
  entry: PaperBankEntry;
  resource: PaperResourceType;
  onClose: () => void;
  onLoadLocalPdf: () => void;
}

const RESOURCE_META: Record<
  PaperResourceType,
  { badge: string; title: string; badgeClass: string }
> = {
  qp: {
    badge: 'QP',
    title: 'Question Paper',
    badgeClass: 'bg-[#0071E3]/12 text-[#0071E3] dark:bg-[#0A84FF]/20 dark:text-[#64D2FF]',
  },
  ms: {
    badge: 'MS',
    title: 'Mark Scheme',
    badgeClass: 'bg-emerald-500/14 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  },
  er: {
    badge: 'ER',
    title: 'Examiner Report',
    badgeClass: 'bg-amber-500/14 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
  },
  gt: {
    badge: 'GT',
    title: 'Grade Thresholds',
    badgeClass: 'bg-[#AF52DE]/14 text-[#7D2CA8] dark:bg-[#BF5AF2]/20 dark:text-[#DA8FFF]',
  },
};

export function ResourceLauncherModal({
  entry,
  resource,
  onClose,
  onLoadLocalPdf,
}: ResourceLauncherModalProps) {
  const [copied, setCopied] = useState(false);
  const meta = RESOURCE_META[resource];
  const fileName = entry.files[resource];
  const links = buildResourceMirrorLinks(entry, resource);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fileName);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 dark:bg-black/65 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Open ${meta.title} for ${entry.paperCode}`}
      onClick={onClose}
    >
      <div
        className="apple-card w-full max-w-md rounded-[24px] p-5 sm:p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${meta.badgeClass}`}
              >
                {meta.badge}
              </span>
              <span className="text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                {meta.title} · {entry.session} {entry.year}
              </span>
            </div>
            <h2 className="font-display text-[20px] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
              {entry.paperCode}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resource launcher"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Exact Filename Strip */}
        <div className="apple-subsurface rounded-[14px] px-3.5 py-2.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
            {fileName}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-black/[0.06] dark:bg-white/[0.12] px-2.5 py-1 text-[11px] font-semibold text-[#1D1D1F] dark:text-white hover:bg-black/[0.1] dark:hover:bg-white/[0.18] transition-colors cursor-pointer"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {/* Official & Mirror Links */}
        <div className="space-y-2">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full flex items-center justify-between gap-3 rounded-[14px] px-4 py-2.5 transition-colors ${
                link.primary
                  ? 'bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF] text-white shadow-[0_2px_10px_rgba(0,113,227,0.28)]'
                  : 'bg-black/[0.035] hover:bg-black/[0.07] dark:bg-white/[0.06] dark:hover:bg-white/[0.11] border border-black/[0.05] dark:border-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7]'
              }`}
            >
              <div className="min-w-0">
                <div className="text-[13px] font-semibold truncate">{link.label}</div>
                <div
                  className={`text-[11.5px] truncate ${
                    link.primary ? 'text-white/80' : 'text-[#6E6E73] dark:text-[#98989D]'
                  }`}
                >
                  {link.subtitle}
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 opacity-85" />
            </a>
          ))}
        </div>

        {/* Local Split-Screen Action */}
        <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onLoadLocalPdf();
            }}
            className="w-full inline-flex h-10 items-center justify-center gap-2 rounded-full bg-black/[0.05] hover:bg-black/[0.09] dark:bg-white/[0.1] dark:hover:bg-white/[0.16] text-[12.5px] font-semibold text-[#1D1D1F] dark:text-white transition-colors cursor-pointer"
          >
            <FileUp className="h-4 w-4 text-[#0071E3] dark:text-[#64D2FF]" />
            <span>Load Local PDF into Split-Screen</span>
          </button>
        </div>
      </div>
    </div>
  );
}
