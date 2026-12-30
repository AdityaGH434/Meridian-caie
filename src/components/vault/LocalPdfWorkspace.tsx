import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useModalScrollLock } from '../ui/ModalShell';
import {
  X,
  Upload,
  FileText,
  ScanText,
  PenLine,
  Crop,
  Camera,
  ClipboardPaste,
  Flag,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Loader2,
  ArrowUpRight,
  Lock,
  Trash2,
  Clock,
  RefreshCw,
} from 'lucide-react';
import { PAST_PAPERS } from '../../data/papers';
import { SUBJECTS } from '../../data/subjects';
import type {
  DecoderAnalysis,
  RecentLocalPdf,
  SubjectCode,
} from '../../types/caie';
import {
  buildRecentPdfEntry,
  classifyPdfDropFiles,
  formatFileSize,
  parseCambridgePdfFilename,
  type ParsedCambridgePdf,
} from '../../utils/pdfParser';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { PdfCanvasViewer, type CapturedPdfPage } from './PdfCanvasViewer';
import { FormattedSciText } from '../ui/FormattedSciText';
import type { ExtractedPdfQuestion } from '../../utils/pdfQuestionExtractor';

interface LocalPdfWorkspaceProps {
  activeSubject: SubjectCode;
  isActive?: boolean;
  recentLocalPdfs: RecentLocalPdf[];
  scratchpads: Record<string, string>;
  initialFiles?: File[] | null;
  onClearInitialFiles?: () => void;
  onClose: () => void;
  onLogRecentPdf: (entry: RecentLocalPdf) => void;
  onClearRecentPdfs: () => void;
  onSaveScratchpad: (paperKey: string, text: string) => void;
  onLogWeakTopicMistake: (
    topicId: string,
    subject: SubjectCode,
    marksEarned: number,
    marksAvailable: number
  ) => void;
  onOpenInFullDecoder: (prefill: DecoderPrefill) => void;
}

interface AttachedImage {
  dataUrl: string;
  mimeType: string;
  sourceLabel: string;
}

type RightPaneTab = 'ms' | 'decoder' | 'scratchpad';

export function LocalPdfWorkspace({
  activeSubject,
  isActive = true,
  recentLocalPdfs,
  scratchpads,
  initialFiles,
  onClearInitialFiles,
  onClose,
  onLogRecentPdf,
  onClearRecentPdfs,
  onSaveScratchpad,
  onLogWeakTopicMistake,
  onOpenInFullDecoder,
}: LocalPdfWorkspaceProps) {
  const consumedInitialRef = useRef(false);
  const [qpFile, setQpFile] = useState<File | null>(null);
  const [msFile, setMsFile] = useState<File | null>(null);
  const [qpUrl, setQpUrl] = useState<string | null>(null);
  const [msUrl, setMsUrl] = useState<string | null>(null);
  const [isDraggingGlobal, setIsDraggingGlobal] = useState(false);
  const [isDraggingMs, setIsDraggingMs] = useState(false);
  const [dropError, setDropError] = useState<string | null>(null);

  const [rightTab, setRightTab] = useState<RightPaneTab>('ms');
  const [mobilePane, setMobilePane] = useState<'qp' | 'right'>('qp');

  // Popovers in top action bar
  const [captureMenuOpen, setCaptureMenuOpen] = useState(false);
  const [mistakeMenuOpen, setMistakeMenuOpen] = useState(false);
  const [mistakeMarksLost, setMistakeMarksLost] = useState(2);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Extracted questions from uploaded QP PDF (parsed via pdfjs getTextContent)
  const [extractedQuestions, setExtractedQuestions] = useState<ExtractedPdfQuestion[]>([]);
  const [extractionStatus, setExtractionStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [qpJumpRequest, setQpJumpRequest] = useState<{ page: number; nonce: number } | null>(null);

  // Inline AI Decoder state
  const [questionText, setQuestionText] = useState('');
  const [markSchemeSnippet, setMarkSchemeSnippet] = useState('');
  const [studentAnswer, setStudentAnswer] = useState('');
  const [marksAvailable, setMarksAvailable] = useState(4);
  const [attachedImage, setAttachedImage] = useState<AttachedImage | null>(null);
  const [decoderLoading, setDecoderLoading] = useState(false);
  const [decoderError, setDecoderError] = useState<string | null>(null);
  const [decoderAnalysis, setDecoderAnalysis] = useState<DecoderAnalysis | null>(null);

  // Camera state (permission ONLY requested when user explicitly clicks Open Camera)
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const mainInputRef = useRef<HTMLInputElement | null>(null);
  const msInputRef = useRef<HTMLInputElement | null>(null);
  const cropInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const qpParsed: ParsedCambridgePdf | null = useMemo(
    () => (qpFile ? parseCambridgePdfFilename(qpFile.name, PAST_PAPERS) : null),
    [qpFile]
  );

  const msParsed: ParsedCambridgePdf | null = useMemo(
    () => (msFile ? parseCambridgePdfFilename(msFile.name, PAST_PAPERS) : null),
    [msFile]
  );

  const primaryParsed = qpParsed ?? msParsed;
  const effectiveSubject: SubjectCode = primaryParsed?.subject ?? activeSubject;
  const subjectMeta = SUBJECTS[effectiveSubject];
  const scratchpadKey =
    primaryParsed?.paperCode ?? qpFile?.name ?? msFile?.name ?? 'local-pdf-scratchpad';
  const scratchpadText = scratchpads[scratchpadKey] ?? '';

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 3200);
  }, []);

  const selectedQuestion = useMemo(
    () => extractedQuestions.find((q) => q.id === selectedQuestionId) ?? null,
    [extractedQuestions, selectedQuestionId]
  );

  const markOptions = useMemo(() => {
    const base = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 20];
    if (marksAvailable > 0 && !base.includes(marksAvailable)) {
      return [...base, marksAvailable].sort((a, b) => a - b);
    }
    return base;
  }, [marksAvailable]);

  // Reset extracted questions whenever the Question Paper file changes
  useEffect(() => {
    setExtractedQuestions([]);
    setSelectedQuestionId(null);
    setQpJumpRequest(null);
    setExtractionStatus(qpFile ? 'loading' : 'idle');
  }, [qpFile]);

  // Object URL lifecycle (prevents memory leaks)
  useEffect(() => {
    if (!qpFile) {
      setQpUrl(null);
      return;
    }
    const url = URL.createObjectURL(qpFile);
    setQpUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [qpFile]);

  useEffect(() => {
    if (!msFile) {
      setMsUrl(null);
      return;
    }
    const url = URL.createObjectURL(msFile);
    setMsUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [msFile]);

  const stopCamera = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
    setIsCameraReady(false);
  }, []);

  // Clean up camera & toast timer on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Pause camera, transient menus, and toast timer when Vault tab is hidden
  useEffect(() => {
    if (!isActive) {
      stopCamera();
      setCaptureMenuOpen(false);
      setMistakeMenuOpen(false);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
    }
  }, [isActive, stopCamera]);

  // Escape key closes modal/popovers (only when parent tab is active)
  useEffect(() => {
    if (!isActive) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (captureMenuOpen || mistakeMenuOpen) {
          setCaptureMenuOpen(false);
          setMistakeMenuOpen(false);
        } else if (cameraOpen) {
          stopCamera();
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isActive, captureMenuOpen, mistakeMenuOpen, cameraOpen, onClose, stopCamera]);

  // Clipboard paste listener for instant Ctrl+V / Cmd+V screenshot to Decoder
  useEffect(() => {
    if (!isActive || (!qpFile && !msFile)) return;
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith('image/')) {
          const blob = item.getAsFile();
          if (!blob) continue;
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === 'string') {
              setAttachedImage({
                dataUrl: reader.result,
                mimeType: blob.type || 'image/png',
                sourceLabel: 'Pasted screenshot',
              });
              setRightTab('decoder');
              setMobilePane('right');
              setDecoderError(null);
              showToast('Screenshot attached to Mark-Scheme Decoder');
            }
          };
          reader.readAsDataURL(blob);
          break;
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [isActive, qpFile, msFile, showToast]);

  // Bulletproof Camera Stream & <video> Readiness
  useEffect(() => {
    if (!cameraOpen || !isActive) {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      setIsCameraReady(false);
      return;
    }

    let cancelled = false;
    let pollInterval: number | null = null;
    let fallbackTimer: number | null = null;

    setCameraError(null);
    setIsCameraReady(false);

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Camera access is not supported here. Paste (⌘V) or upload a crop instead.');
      setCameraOpen(false);
      return;
    }

    navigator.mediaDevices
      .getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      })
      .then(async (stream) => {
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;

        const video = videoRef.current;
        if (video) {
          video.srcObject = stream;
          try {
            await video.play();
          } catch {
            // Autoplay catch
          }
        }

        const checkReady = () => {
          if (cancelled) return;
          const v = videoRef.current;
          if (v) {
            if (!v.srcObject && streamRef.current) {
              v.srcObject = streamRef.current;
              v.play().catch(() => {});
            }
            if (v.readyState >= 2 || v.videoWidth > 0) {
              setIsCameraReady(true);
              if (pollInterval !== null) {
                window.clearInterval(pollInterval);
                pollInterval = null;
              }
            }
          }
        };

        checkReady();
        pollInterval = window.setInterval(checkReady, 120);

        fallbackTimer = window.setTimeout(() => {
          if (!cancelled) {
            setIsCameraReady(true);
            if (pollInterval !== null) {
              window.clearInterval(pollInterval);
              pollInterval = null;
            }
          }
        }, 2500);
      })
      .catch(() => {
        if (cancelled) return;
        setCameraError('Camera permission denied or camera unavailable. Use Paste (⌘V) or Upload Crop instead.');
        setIsCameraReady(false);
      });

    return () => {
      cancelled = true;
      if (pollInterval !== null) {
        window.clearInterval(pollInterval);
        pollInterval = null;
      }
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      setIsCameraReady(false);
    };
  }, [cameraOpen, isActive]);

  const openCamera = () => {
    setCaptureMenuOpen(false);
    setCameraError(null);
    setRightTab('decoder');
    setMobilePane('right');
    setIsCameraReady(false);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Camera access is not supported here. Paste (⌘V) or upload a crop instead.');
      return;
    }
    setCameraOpen(true);
  };

  const takeCameraSnapshot = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    setAttachedImage({
      dataUrl: canvas.toDataURL('image/jpeg', 0.85),
      mimeType: 'image/jpeg',
      sourceLabel: 'Camera capture',
    });
    stopCamera();
    showToast('Camera snapshot sent to Decoder');
  };

  const handleScreenCapture = async () => {
    setCaptureMenuOpen(false);
    setCameraError(null);
    setRightTab('decoder');
    setMobilePane('right');
    const md = navigator.mediaDevices as MediaDevices & {
      getDisplayMedia?: (opts: MediaStreamConstraints) => Promise<MediaStream>;
    };
    if (!md?.getDisplayMedia) {
      setCameraError(
        'Screen crop is unavailable in this embedded view. Take a screenshot and press ⌘V / Ctrl+V or click Upload Crop.'
      );
      return;
    }
    try {
      const stream = await md.getDisplayMedia({ video: true });
      const track = stream.getVideoTracks()[0];
      const video = document.createElement('video');
      video.srcObject = stream;
      await video.play();
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 1280;
      canvas.height = video.videoHeight || 720;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
      track.stop();
      setAttachedImage({
        dataUrl: canvas.toDataURL('image/png'),
        mimeType: 'image/png',
        sourceLabel: 'Screen capture',
      });
      showToast('Screen capture attached to Decoder');
    } catch {
      setCameraError(
        'Screen capture was cancelled or blocked. Take a screenshot and press ⌘V / Ctrl+V or click Upload Crop.'
      );
    }
  };

  const handleCropFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setDecoderError('Please select a PNG, JPG, or WebP screenshot image.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAttachedImage({
          dataUrl: reader.result,
          mimeType: file.type,
          sourceLabel: file.name,
        });
        setRightTab('decoder');
        setMobilePane('right');
        setDecoderError(null);
        setCaptureMenuOpen(false);
        showToast('Question crop sent to Decoder');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const loadPdfFiles = useCallback(
    (rawFiles: File[]) => {
      setDropError(null);
      const pdfs = rawFiles.filter(
        (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
      );
      if (pdfs.length === 0) {
        setDropError('Please select PDF files (.pdf). Your files never leave your device.');
        return;
      }

      const selected = pdfs.slice(0, 2);
      const { qpIndex, msIndex } = classifyPdfDropFiles(
        selected.map((f) => f.name),
        PAST_PAPERS
      );

      const nextQp = qpIndex !== null ? selected[qpIndex] : qpFile;
      const nextMs = msIndex !== null ? selected[msIndex] : msFile;

      if (qpIndex !== null) setQpFile(selected[qpIndex]);
      if (msIndex !== null) setMsFile(selected[msIndex]);

      // Set active right tab nicely
      if (msIndex !== null) {
        setRightTab('ms');
      } else {
        setRightTab('decoder');
      }

      const mainFile = qpIndex !== null ? selected[qpIndex] : selected[msIndex ?? 0];
      if (mainFile) {
        const parsed = parseCambridgePdfFilename(mainFile.name, PAST_PAPERS);
        const entry = buildRecentPdfEntry(
          parsed,
          nextMs && nextMs !== mainFile ? nextMs.name : undefined
        );
        onLogRecentPdf(entry);
        showToast(
          parsed.subject
            ? `Detected ${parsed.displayLabel}`
            : `Opened ${mainFile.name} locally`
        );
      }
      if (nextQp && nextMs) {
        setMobilePane('qp');
      }
    },
    [msFile, onLogRecentPdf, qpFile, showToast]
  );

  // Load any PDF files handed off directly from the Hero landing dropzone
  useEffect(() => {
    if (consumedInitialRef.current || !initialFiles || initialFiles.length === 0) return;
    consumedInitialRef.current = true;
    loadPdfFiles(initialFiles);
    onClearInitialFiles?.();
  }, [initialFiles, loadPdfFiles, onClearInitialFiles]);

  const handleGlobalDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingGlobal(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) loadPdfFiles(files);
  };

  const handleMsDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingMs(false);
    const file = Array.from(e.dataTransfer.files).find(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (!file) {
      setDropError('Please drop a valid Mark Scheme .pdf file.');
      return;
    }
    setMsFile(file);
    setRightTab('ms');
    if (qpFile) {
      const parsed = parseCambridgePdfFilename(qpFile.name, PAST_PAPERS);
      onLogRecentPdf(buildRecentPdfEntry(parsed, file.name));
    }
    showToast(`Paired Mark Scheme: ${file.name}`);
  };

  const handleAnalyzeInline = async () => {
    setDecoderError(null);
    if (!questionText.trim() && !attachedImage) {
      setDecoderError('Paste the question text or attach a screenshot crop of the question first.');
      return;
    }
    if (!studentAnswer.trim() && !attachedImage) {
      setDecoderError('Enter your working or attach a screenshot of your answer to grade.');
      return;
    }

    setDecoderLoading(true);
    try {
      const res = await fetch('/api/analyze-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectCode: effectiveSubject,
          paperCode: selectedQuestion
            ? `${primaryParsed?.paperCode ?? qpFile?.name ?? 'Local PDF'} ${selectedQuestion.label}`
            : primaryParsed?.paperCode ?? qpFile?.name ?? 'Local PDF',
          topicId: '',
          marksAvailable,
          questionText:
            questionText.trim() ||
            'Transcribe the question shown in the attached PDF screenshot crop and evaluate the student response.',
          markSchemeText: markSchemeSnippet.trim(),
          studentAnswer: studentAnswer.trim(),
          imageBase64: attachedImage?.dataUrl ?? '',
          imageMimeType: attachedImage?.mimeType ?? '',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDecoderError(
          data.error ||
            'Examiner-calibrated grading is unavailable right now. You can still log mistakes directly to your weak-topic tracker.'
        );
        return;
      }
      setDecoderAnalysis(data.analysis as DecoderAnalysis);
      if (data.analysis && typeof data.analysis.marksAwarded === 'number' && data.analysis.detectedTopicId) {
        onLogWeakTopicMistake(
          data.analysis.detectedTopicId,
          effectiveSubject,
          data.analysis.marksAwarded,
          data.analysis.marksAvailable || marksAvailable
        );
        showToast('Graded & synced to Studio mastery ring');
      }
    } catch {
      setDecoderError('Network error reaching Mark-Scheme Decoder. Check your connection and try again.');
    } finally {
      setDecoderLoading(false);
    }
  };

  const handleLogMistakeTopic = (topicId: string) => {
    const topic = subjectMeta.topics.find((t) => t.id === topicId);
    const maxM = Math.max(mistakeMarksLost, 4);
    const earned = Math.max(0, maxM - mistakeMarksLost);
    onLogWeakTopicMistake(topicId, effectiveSubject, earned, maxM);
    setMistakeMenuOpen(false);
    showToast(
      `Logged −${mistakeMarksLost} ${mistakeMarksLost === 1 ? 'mark' : 'marks'} on ${topic ? `${topic.code} ${topic.title.split('&')[0].trim()}` : topicId}`
    );
  };

  const handleSelectExtractedQuestion = useCallback(
    (q: ExtractedPdfQuestion) => {
      setSelectedQuestionId(q.id);
      setQuestionText(q.text);
      if (q.marks != null && q.marks > 0) {
        setMarksAvailable(q.marks);
      }
      setDecoderError(null);
      setDecoderAnalysis(null);
      setQpJumpRequest({ page: q.pageNumber, nonce: Date.now() });
      showToast(
        q.marks != null
          ? `Loaded ${q.label} (p. ${q.pageNumber} · ${q.marks}m)`
          : `Loaded ${q.label} (p. ${q.pageNumber})`
      );
    },
    [showToast]
  );

  const handleOpenFullDecoder = () => {
    onOpenInFullDecoder({
      subject: effectiveSubject,
      paperCode: selectedQuestion
        ? `${primaryParsed?.paperCode ?? qpFile?.name ?? 'Local PDF'} ${selectedQuestion.label}`
        : primaryParsed?.paperCode ?? qpFile?.name ?? 'Local PDF',
      topicId: decoderAnalysis?.detectedTopicId || '',
      marksAvailable,
      questionText:
        questionText.trim() ||
        (attachedImage ? 'See attached screenshot crop from local PDF.' : ''),
      markSchemeText: markSchemeSnippet.trim(),
      studentAnswer: studentAnswer.trim(),
      imageDataUrl: attachedImage?.dataUrl,
      imageMimeType: attachedImage?.mimeType,
      imageSourceLabel: attachedImage?.sourceLabel,
    });
  };

  const handleSendPdfPageToDecoder = useCallback(
    (paneLabel: 'QP' | 'MS', fileName: string, capture: CapturedPdfPage) => {
      setAttachedImage({
        dataUrl: capture.dataUrl,
        mimeType: 'image/png',
        sourceLabel: `${fileName} · Page ${capture.pageNumber} of ${capture.totalPages} (${paneLabel})`,
      });
      setRightTab('decoder');
      setMobilePane('right');
      setDecoderError(null);
      showToast(
        `Page ${capture.pageNumber} of ${capture.totalPages} (${paneLabel}) sent to Mark-Scheme Decoder`
      );
    },
    [showToast]
  );

  const hasAnyPdf = Boolean(qpFile || msFile);

  useModalScrollLock(isActive);

  const modalContent = (
    <div
      aria-hidden={!isActive || undefined}
      className={
        isActive
          ? 'fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4'
          : 'hidden'
      }
      role="dialog"
      aria-modal="true"
      aria-label="Local PDF Split-Screen Workspace"
    >
      {/* Hidden file inputs */}
      <input
        ref={mainInputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        onChange={(e) => {
          if (e.target.files) loadPdfFiles(Array.from(e.target.files));
          e.target.value = '';
        }}
        className="hidden"
      />
      <input
        ref={msInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) {
            setMsFile(f);
            setRightTab('ms');
            if (qpFile) {
              const parsed = parseCambridgePdfFilename(qpFile.name, PAST_PAPERS);
              onLogRecentPdf(buildRecentPdfEntry(parsed, f.name));
            }
            showToast(`Paired Mark Scheme: ${f.name}`);
          }
          e.target.value = '';
        }}
        className="hidden"
      />
      <input
        ref={cropInputRef}
        type="file"
        accept="image/*"
        onChange={handleCropFileUpload}
        className="hidden"
      />

      <div
        className="w-full h-full sm:rounded-2xl max-w-[1440px] flex flex-col overflow-hidden bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 shadow-2xl relative"
        onDragOver={(e) => {
          e.preventDefault();
          if (!hasAnyPdf) setIsDraggingGlobal(true);
        }}
        onDragLeave={() => setIsDraggingGlobal(false)}
        onDrop={!hasAnyPdf ? handleGlobalDrop : undefined}
      >
        {/* Top Frosted Liquid Glass Title Bar */}
        <div className="liquid-glass-bar flex h-13 shrink-0 items-center justify-between gap-3 px-4 sm:px-5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 text-[#0071E3] dark:text-[#0A84FF] shrink-0">
              <FileText className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0 flex items-center gap-2 flex-wrap">
              <span className="font-display text-[14px] font-semibold text-[#1D1D1F] dark:text-white truncate">
                {primaryParsed ? primaryParsed.displayLabel : 'Local PDF Split-Screen Workspace'}
              </span>
              {primaryParsed?.thresholdIsExact && primaryParsed.thresholdLabel && (
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums whitespace-nowrap bg-[#34C759]/12 text-[#248A3D] dark:bg-[#30D158]/20 dark:text-[#30D158]">
                  {primaryParsed.thresholdLabel}
                </span>
              )}
              <span className="hidden md:inline-flex items-center gap-1 rounded-full bg-black/[0.04] dark:bg-white/[0.08] px-2.5 py-0.5 text-[11px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] whitespace-nowrap">
                <Lock className="h-2.5 w-2.5" />
                <span>100% Local · Zero Upload</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasAnyPdf && (
              <button
                type="button"
                onClick={() => mainInputRef.current?.click()}
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-3 text-[12px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors whitespace-nowrap"
              >
                <RefreshCw className="h-3 w-3" />
                <span className="hidden sm:inline">Replace PDFs</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close local PDF workspace"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Inline Toast Notification */}
        {toastMsg && (
          <div className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] inline-flex items-center gap-2 rounded-full bg-[#1D1D1F]/92 dark:bg-[#F5F5F7]/95 px-4 py-2 text-[12.5px] font-medium text-white dark:text-[#1D1D1F] shadow-xl backdrop-blur-md">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#30D158] dark:text-[#248A3D]" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* DROP ZONE VIEW (before PDFs are selected) */}
        {!hasAnyPdf ? (
          <div className="flex-1 min-h-0 overflow-y-auto p-6 sm:p-10 bg-[#F5F5F7] dark:bg-[#0D0D0F] flex flex-col items-center justify-center gap-6">
            <div
              className={`w-full max-w-2xl rounded-[24px] border-2 border-dashed p-8 sm:p-11 text-center transition-all bg-white dark:bg-[#1C1C1E] shadow-[0_2px_18px_rgba(0,0,0,0.04)] ${
                isDraggingGlobal
                  ? 'border-[#0071E3] dark:border-[#0A84FF] bg-[#0071E3]/[0.04] dark:bg-[#0A84FF]/[0.08] scale-[1.01]'
                  : 'border-black/[0.12] dark:border-white/[0.16]'
              }`}
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 text-[#0071E3] dark:text-[#0A84FF]">
                <Upload className="h-6 w-6" />
              </div>
              <h2 className="font-display text-[22px] font-bold tracking-tight text-[#1D1D1F] dark:text-white">
                Drop your Question Paper &amp; Mark Scheme PDFs
              </h2>
              <p className="mt-2 text-[13.5px] text-[#6E6E73] dark:text-[#98989D] max-w-md mx-auto leading-relaxed">
                Select 1 or 2 local <span className="font-mono">.pdf</span> files from your Mac or iPad. Rendered 100% privately in your browser with zero server upload.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => mainInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-6 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors shadow-sm"
                >
                  <FileText className="h-4 w-4" />
                  <span>Choose Local PDFs</span>
                </button>
              </div>

              {dropError && (
                <p className="mt-4 text-[12.5px] font-medium text-[#FF3B30] dark:text-[#FF453A]">
                  {dropError}
                </p>
              )}

              <div className="mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11.5px] text-[#8E8E93]">
                <span>Auto-detects Cambridge codes like</span>
                <code className="font-mono px-2 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#E5E5EA]">
                  9701_m24_qp_22.pdf
                </code>
                <code className="font-mono px-2 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#E5E5EA]">
                  9702_s24_ms_42.pdf
                </code>
              </div>
            </div>

            {/* Recent Local PDFs (persisted in localStorage) */}
            {recentLocalPdfs.length > 0 && (
              <div className="w-full max-w-2xl apple-card rounded-[20px] p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#1D1D1F] dark:text-white">
                    <Clock className="h-3.5 w-3.5 text-[#8E8E93]" />
                    <span>Recent Local PDF Sessions</span>
                  </div>
                  <button
                    type="button"
                    onClick={onClearRecentPdfs}
                    className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#6E6E73] hover:text-[#FF3B30] dark:text-[#98989D] dark:hover:text-[#FF453A] transition-colors"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Clear</span>
                  </button>
                </div>
                <div className="divide-y divide-black/[0.05] dark:divide-white/[0.07]">
                  {recentLocalPdfs.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      className="py-2.5 flex items-center justify-between gap-3 text-[12.5px]"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                          {item.displayLabel}
                        </div>
                        <div className="text-[11px] font-mono text-[#8E8E93] truncate">
                          {item.fileName}
                          {item.pairedMsFileName ? ` + ${item.pairedMsFileName}` : ''}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {item.thresholdIsExact && item.thresholdLabel && (
                          <span className="hidden sm:inline rounded-full bg-[#34C759]/12 dark:bg-[#30D158]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#248A3D] dark:text-[#30D158] tabular-nums">
                            {item.thresholdLabel}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => mainInputRef.current?.click()}
                          className="rounded-full bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 px-2.5 py-1 text-[11px] font-semibold text-[#0071E3] dark:text-[#0A84FF] hover:bg-[#0071E3] hover:text-white transition-colors"
                        >
                          Re-open
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ACTIVE SPLIT-SCREEN PDF WORKSPACE */
          <div className="flex-1 min-h-0 flex flex-col">
            {/* Compact Frosted Liquid Glass Action Bar */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-2 border-b border-black/[0.06] dark:border-white/[0.09] bg-white/75 dark:bg-zinc-900/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-none shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                {/* Screenshot / Crop Question to Decoder Popover Trigger */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setCaptureMenuOpen((o) => !o);
                      setMistakeMenuOpen(false);
                    }}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-3.5 text-[12px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors whitespace-nowrap"
                  >
                    <Crop className="h-3.5 w-3.5" />
                    <span>Screenshot / Crop Question to Decoder</span>
                  </button>

                  {captureMenuOpen && (
                    <div className="absolute left-0 top-10 w-64 rounded-[16px] bg-white dark:bg-[#2C2C2E] border border-black/[0.08] dark:border-white/[0.12] shadow-xl p-1.5 z-30">
                      <button
                        type="button"
                        onClick={() => {
                          setCaptureMenuOpen(false);
                          setRightTab('decoder');
                          setMobilePane('right');
                          showToast('Press ⌘V / Ctrl+V to paste a screenshot crop');
                        }}
                        className="w-full flex items-center gap-2.5 rounded-[11px] px-3 py-2 text-left text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.1]"
                      >
                        <ClipboardPaste className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF]" />
                        <div>
                          <div>Paste Screenshot (⌘V / Ctrl+V)</div>
                          <div className="text-[11px] font-normal text-[#8E8E93]">
                            Snip from PDF, then paste
                          </div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => cropInputRef.current?.click()}
                        className="w-full flex items-center gap-2.5 rounded-[11px] px-3 py-2 text-left text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.1]"
                      >
                        <Upload className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF]" />
                        <div>
                          <div>Upload Question Crop</div>
                          <div className="text-[11px] font-normal text-[#8E8E93]">
                            PNG, JPG, or iPad screenshot
                          </div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={handleScreenCapture}
                        className="w-full flex items-center gap-2.5 rounded-[11px] px-3 py-2 text-left text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.1]"
                      >
                        <Crop className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF]" />
                        <div>
                          <div>Capture Window / Screen</div>
                          <div className="text-[11px] font-normal text-[#8E8E93]">
                            Grab current PDF question
                          </div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={openCamera}
                        className="w-full flex items-center gap-2.5 rounded-[11px] px-3 py-2 text-left text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.1]"
                      >
                        <Camera className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF]" />
                        <div>
                          <div>Open Camera</div>
                          <div className="text-[11px] font-normal text-[#8E8E93]">
                            Snap handwritten working
                          </div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>

                {/* Log Mistake to Weak-Topic Tracker Popover Trigger */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setMistakeMenuOpen((o) => !o);
                      setCaptureMenuOpen(false);
                    }}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#FF9F0A]/12 dark:bg-[#FF9F0A]/20 px-3.5 text-[12px] font-semibold text-[#C93400] dark:text-[#FF9F0A] hover:bg-[#FF9F0A]/22 transition-colors whitespace-nowrap"
                  >
                    <Flag className="h-3.5 w-3.5" />
                    <span>Log Mistake to Weak-Topic Tracker</span>
                  </button>

                  {mistakeMenuOpen && (
                    <div className="absolute left-0 top-10 w-80 max-w-[90vw] rounded-[18px] bg-white dark:bg-[#2C2C2E] border border-black/[0.08] dark:border-white/[0.12] shadow-xl p-3 z-30">
                      <div className="flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-black/[0.06] dark:border-white/[0.1]">
                        <span className="text-[12px] font-semibold text-[#1D1D1F] dark:text-white">
                          {subjectMeta.code} {subjectMeta.shortName} Chapters
                        </span>
                        <div className="inline-flex items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/[0.1] p-0.5 tabular-nums">
                          {[1, 2, 3, 4].map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setMistakeMarksLost(m)}
                              className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                                mistakeMarksLost === m
                                  ? 'bg-[#FF3B30] text-white'
                                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                              }`}
                            >
                              −{m}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="max-h-56 overflow-y-auto space-y-0.5">
                        {subjectMeta.topics.map((topic) => (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => handleLogMistakeTopic(topic.id)}
                            className="w-full flex items-center justify-between gap-2 rounded-[10px] px-2.5 py-2 text-left text-[12px] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.05] dark:hover:bg-white/[0.1] transition-colors"
                          >
                            <span className="truncate">
                              <span className="font-mono font-semibold text-[#0071E3] dark:text-[#0A84FF] mr-1.5">
                                {topic.code}
                              </span>
                              {topic.title}
                            </span>
                            <span className="text-[11px] font-semibold text-[#FF3B30] dark:text-[#FF453A] shrink-0">
                              Log
                            </span>
                          </button>
                        ))}
                      </div>
                      <p className="mt-2 pt-2 border-t border-black/[0.06] dark:border-white/[0.1] text-[11px] text-[#8E8E93]">
                        Updates your Syllabus Mastery ring in Studio immediately.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!msFile && (
                  <button
                    type="button"
                    onClick={() => msInputRef.current?.click()}
                    className="inline-flex h-7 items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-3 text-[11.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors whitespace-nowrap"
                  >
                    <Upload className="h-3 w-3" />
                    <span>Pair Mark Scheme PDF</span>
                  </button>
                )}
                {/* Mobile pane switcher */}
                <div className="lg:hidden inline-flex items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1]">
                  <button
                    type="button"
                    onClick={() => setMobilePane('qp')}
                    className={`px-3 py-1 rounded-full text-[11.5px] font-semibold ${
                      mobilePane === 'qp'
                        ? 'bg-white text-[#1D1D1F] dark:bg-[#2C2C2E] dark:text-white'
                        : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                    }`}
                  >
                    Paper
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobilePane('right')}
                    className={`px-3 py-1 rounded-full text-[11.5px] font-semibold ${
                      mobilePane === 'right'
                        ? 'bg-white text-[#1D1D1F] dark:bg-[#2C2C2E] dark:text-white'
                        : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                    }`}
                  >
                    {rightTab === 'ms' ? 'MS' : rightTab === 'decoder' ? 'Decoder' : 'Notes'}
                  </button>
                </div>
              </div>
            </div>

            {/* Dual-Pane Split View */}
            <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-black/[0.06] dark:divide-white/[0.1]">
              {/* Left Pane: Question Paper PDF */}
              <div
                className={`${
                  mobilePane === 'qp' ? 'flex' : 'hidden'
                } lg:flex flex-col min-h-0 bg-white dark:bg-[#1C1C1E]`}
              >
                <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0 text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
                    <span className="font-medium text-[#1D1D1F] dark:text-white truncate">
                      {qpFile ? qpFile.name : 'No Question Paper loaded'}
                    </span>
                    {qpFile && (
                      <span className="font-mono opacity-75 shrink-0 tabular-nums">
                        {formatFileSize(qpFile.size)}
                      </span>
                    )}
                  </div>
                  {qpUrl && (
                    <div className="flex items-center gap-2.5 shrink-0">
                      <a
                        href={qpUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:underline shrink-0"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                      <a
                        href={qpUrl}
                        download={qpFile?.name}
                        className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D] hover:text-[#1D1D1F] dark:hover:text-white shrink-0"
                      >
                        Save
                      </a>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-h-0 bg-[#E5E5EA] dark:bg-[#0B0B0D] relative">
                  {qpFile ? (
                    <PdfCanvasViewer
                      file={qpFile}
                      paneLabel="QP"
                      targetPageRequest={qpJumpRequest}
                      onSendPageToDecoder={(capture) =>
                        handleSendPdfPageToDecoder('QP', qpFile.name, capture)
                      }
                      onQuestionsExtracted={(qs, status) => {
                        setExtractedQuestions(qs);
                        setExtractionStatus(status);
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center gap-3">
                      <FileText className="h-8 w-8 text-[#8E8E93]" />
                      <div className="text-[14px] font-semibold text-[#1D1D1F] dark:text-white">
                        Only Mark Scheme loaded
                      </div>
                      <p className="text-[12.5px] text-[#6E6E73] dark:text-[#98989D] max-w-xs">
                        Add a Question Paper PDF to read both side-by-side.
                      </p>
                      <button
                        type="button"
                        onClick={() => mainInputRef.current?.click()}
                        className="rounded-full bg-[#0071E3] px-4 py-1.5 text-[12px] font-semibold text-white"
                      >
                        Add Question Paper PDF
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Pane: Mark Scheme PDF / AI Question Decoder / Quick Scratchpad */}
              <div
                className={`${
                  mobilePane === 'right' ? 'flex' : 'hidden'
                } lg:flex flex-col min-h-0 bg-[#F5F5F7] dark:bg-[#141416]`}
              >
                <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
                  <div
                    className="inline-flex items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1]"
                    role="tablist"
                    aria-label="Right pane view"
                  >
                    {(
                      [
                        { id: 'ms', label: 'Mark Scheme PDF', icon: FileText },
                        { id: 'decoder', label: 'Decoder', icon: ScanText },
                        { id: 'scratchpad', label: 'Scratchpad', icon: PenLine },
                      ] as const
                    ).map(({ id, label, icon: Icon }) => {
                      const active = rightTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setRightTab(id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-medium transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-white text-[#1D1D1F] shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:bg-[#2C2C2E] dark:text-white'
                              : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
                          }`}
                        >
                          <Icon className="h-3 w-3" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {rightTab === 'ms' && msFile && (
                    <span className="hidden xl:inline text-[11px] font-mono text-[#8E8E93] truncate max-w-[160px]">
                      {msFile.name}
                    </span>
                  )}
                  {rightTab === 'decoder' && (
                    <button
                      type="button"
                      onClick={handleOpenFullDecoder}
                      className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:underline whitespace-nowrap"
                    >
                      <span>Full Decoder</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  )}
                </div>

                {/* Right Pane Content */}
                {rightTab === 'ms' && (
                  <div
                    className={`flex-1 min-h-0 relative ${
                      isDraggingMs ? 'ring-2 ring-inset ring-[#0071E3] bg-[#0071E3]/5' : ''
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingMs(true);
                    }}
                    onDragLeave={() => setIsDraggingMs(false)}
                    onDrop={handleMsDrop}
                  >
                    {msFile ? (
                      <PdfCanvasViewer
                        file={msFile}
                        paneLabel="MS"
                        onSendPageToDecoder={(capture) =>
                          handleSendPdfPageToDecoder('MS', msFile.name, capture)
                        }
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center gap-4">
                        <div className="h-12 w-12 rounded-[16px] bg-black/[0.05] dark:bg-white/[0.08] flex items-center justify-center text-[#6E6E73] dark:text-[#98989D]">
                          <Upload className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <div className="text-[15px] font-semibold text-[#1D1D1F] dark:text-white">
                            Drop your Mark Scheme PDF here
                          </div>
                          <p className="text-[12.5px] text-[#6E6E73] dark:text-[#98989D] max-w-xs">
                            Pair the matching <code className="font-mono">_ms_</code> PDF to check answers side-by-side, or switch to Mark-Scheme Decoder.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => msInputRef.current?.click()}
                            className="rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-[#0077ED]"
                          >
                            Select Mark Scheme PDF
                          </button>
                          <button
                            type="button"
                            onClick={() => setRightTab('decoder')}
                            className="rounded-full bg-black/[0.06] dark:bg-white/[0.1] px-4 py-1.5 text-[12px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.1]"
                          >
                            Use Mark-Scheme Decoder
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {rightTab === 'decoder' && (
                  <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-3.5">
                    {/* Camera live preview when explicitly opened */}
                    {cameraOpen && (
                      <div className="rounded-[16px] overflow-hidden border border-black/[0.1] dark:border-white/[0.15] bg-black relative flex items-center justify-center">
                        <video
                          ref={videoRef}
                          playsInline
                          muted
                          autoPlay
                          onLoadedMetadata={() => setIsCameraReady(true)}
                          onCanPlay={() => setIsCameraReady(true)}
                          onPlaying={() => setIsCameraReady(true)}
                          className="w-full max-h-52 object-cover"
                        />
                        {!isCameraReady && (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-white text-[12px] gap-1.5 p-3 text-center">
                            {cameraError ? (
                              <div className="flex flex-col items-center gap-1.5 text-amber-300">
                                <AlertTriangle className="h-5 w-5 text-amber-400" />
                                <span className="text-[11.5px] max-w-xs">{cameraError}</span>
                              </div>
                            ) : (
                              <>
                                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                <span>Starting camera...</span>
                              </>
                            )}
                          </div>
                        )}
                        <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={takeCameraSnapshot}
                            className="rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold text-[#1D1D1F] shadow-lg cursor-pointer"
                          >
                            Capture Photo
                          </button>
                          <button
                            type="button"
                            onClick={stopCamera}
                            className="rounded-full bg-black/70 px-3 py-1.5 text-[12px] font-medium text-white cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}

                    {cameraError && (
                      <div className="rounded-[12px] bg-[#FF9F0A]/12 border border-[#FF9F0A]/25 px-3 py-2 text-[12px] text-[#C93400] dark:text-[#FF9F0A]">
                        {cameraError}
                      </div>
                    )}

                    {/* Attached Screenshot Crop Preview */}
                    {attachedImage ? (
                      <div className="apple-card rounded-[14px] p-2.5 flex items-center gap-3">
                        <img
                          src={attachedImage.dataUrl}
                          alt="Attached question crop"
                          className="h-20 w-16 object-contain object-top bg-white rounded-[9px] border border-black/[0.08] dark:border-white/[0.12] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-[12.5px] font-semibold text-[#1D1D1F] dark:text-white truncate">
                            {attachedImage.sourceLabel}
                          </div>
                          <div className="text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                            Attached for mark-scheme analysis
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAttachedImage(null)}
                          aria-label="Remove attached image"
                          className="p-1.5 rounded-full text-[#8E8E93] hover:text-[#FF3B30] hover:bg-black/[0.05] dark:hover:bg-white/[0.1]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="rounded-[14px] border border-dashed border-black/[0.14] dark:border-white/[0.16] bg-white/70 dark:bg-[#1C1C1E]/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#6E6E73] dark:text-[#98989D]">
                        <span>Paste a question screenshot (<kbd className="font-mono text-[11px]">⌘V</kbd>) or attach a crop</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => cropInputRef.current?.click()}
                            className="rounded-full bg-black/[0.06] dark:bg-white/[0.1] px-2.5 py-1 text-[11px] font-semibold text-[#1D1D1F] dark:text-white"
                          >
                            Upload
                          </button>
                          <button
                            type="button"
                            onClick={openCamera}
                            className="rounded-full bg-black/[0.06] dark:bg-white/[0.1] px-2.5 py-1 text-[11px] font-semibold text-[#1D1D1F] dark:text-white"
                          >
                            Camera
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Extracted Questions List from Uploaded PDF */}
                    <div className="rounded-[14px] bg-white/80 dark:bg-[#1C1C1E]/80 border border-black/[0.08] dark:border-white/[0.1] overflow-hidden">
                      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-black/[0.06] dark:border-white/[0.08]">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                          {extractionStatus === 'done' && extractedQuestions.length > 0
                            ? `Extracted Questions (${extractedQuestions.length})`
                            : 'Questions in PDF'}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <label htmlFor="local-pdf-marks" className="text-[11px] text-[#8E8E93] sr-only">
                            Marks available
                          </label>
                          <select
                            id="local-pdf-marks"
                            aria-label="Marks available"
                            value={marksAvailable}
                            onChange={(e) => setMarksAvailable(Number(e.target.value))}
                            className="h-6.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-2.5 text-[11px] font-semibold text-[#1D1D1F] dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0071E3] cursor-pointer"
                          >
                            {markOptions.map((m) => (
                              <option key={m} value={m} className="bg-white dark:bg-[#1C1C1E]">
                                {m} {m === 1 ? 'mark' : 'marks'}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {!qpFile ? (
                        <div className="px-3 py-2.5 text-[12px] text-[#6E6E73] dark:text-[#98989D]">
                          Load a Question Paper PDF to extract its questions automatically.
                        </div>
                      ) : extractionStatus === 'loading' ? (
                        <div className="px-3 py-3 flex items-center gap-2 text-[12px] text-[#6E6E73] dark:text-[#98989D]">
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0071E3] dark:text-[#0A84FF]" />
                          <span>Scanning {qpFile.name} for questions...</span>
                        </div>
                      ) : extractedQuestions.length === 0 ? (
                        <div className="px-3 py-2.5 text-[12px] text-[#6E6E73] dark:text-[#98989D] leading-relaxed">
                          No selectable question text found in this PDF (it may be scanned). Send the visible page or paste a screenshot crop to grade.
                        </div>
                      ) : (
                        <div
                          className="max-h-40 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.07]"
                          role="listbox"
                          aria-label="Extracted PDF questions"
                        >
                          {extractedQuestions.map((q) => {
                            const active = selectedQuestionId === q.id;
                            return (
                              <button
                                key={q.id}
                                type="button"
                                role="option"
                                aria-selected={active}
                                onClick={() => handleSelectExtractedQuestion(q)}
                                className={`w-full px-3 py-2 text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#0071E3]/10 dark:bg-[#0A84FF]/18'
                                    : 'hover:bg-black/[0.035] dark:hover:bg-white/[0.06]'
                                }`}
                              >
                                <span
                                  className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 tabular-nums ${
                                    active
                                      ? 'bg-[#0071E3] text-white dark:bg-[#0A84FF]'
                                      : 'bg-black/[0.06] text-[#1D1D1F] dark:bg-white/[0.12] dark:text-white'
                                  }`}
                                >
                                  {q.label}
                                </span>
                                <span className="text-[12px] text-[#1D1D1F] dark:text-[#E5E5EA] truncate flex-1 min-w-0">
                                  {q.snippet}
                                </span>
                                <span className="font-mono text-[10.5px] text-[#6E6E73] dark:text-[#98989D] shrink-0 tabular-nums whitespace-nowrap">
                                  p.{q.pageNumber}
                                  {q.marks != null ? ` · ${q.marks}m` : ''}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <textarea
                      value={questionText}
                      onChange={(e) => setQuestionText(e.target.value)}
                      rows={3}
                      placeholder="Select a question above to auto-fill from the PDF, or paste text / attach a screenshot crop..."
                      className="w-full resize-none rounded-[12px] bg-white dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.12] p-3 text-[12.5px] text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                    />

                    <textarea
                      value={studentAnswer}
                      onChange={(e) => setStudentAnswer(e.target.value)}
                      rows={3}
                      placeholder="Write your attempt or key working steps for examiner M1/A1/B1 grading..."
                      className="w-full resize-none rounded-[12px] bg-white dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.12] p-3 text-[12.5px] text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                    />

                    <input
                      type="text"
                      value={markSchemeSnippet}
                      onChange={(e) => setMarkSchemeSnippet(e.target.value)}
                      placeholder="Optional: paste Mark Scheme line to compare strictly"
                      className="w-full h-8.5 rounded-[10px] bg-white dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.12] px-3 text-[12px] text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                    />

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={handleAnalyzeInline}
                        disabled={decoderLoading}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] disabled:opacity-60 transition-colors"
                      >
                        {decoderLoading ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5" />
                        )}
                        <span>{decoderLoading ? 'Analyzing...' : 'Grade with Mark-Scheme Decoder'}</span>
                      </button>

                      {decoderAnalysis && (
                        <span className="font-mono text-[13px] font-bold text-[#1D1D1F] dark:text-white tabular-nums">
                          {decoderAnalysis.marksAwarded}/{decoderAnalysis.marksAvailable} marks
                        </span>
                      )}
                    </div>

                    {decoderError && (
                      <div className="rounded-[12px] bg-[#FF3B30]/10 border border-[#FF3B30]/20 p-3 flex items-start gap-2 text-[12px] text-[#FF3B30] dark:text-[#FF453A]">
                        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{decoderError}</span>
                      </div>
                    )}

                    {/* Inline Analysis Result */}
                    {decoderAnalysis && (
                      <div className="apple-card rounded-[16px] p-5 space-y-4">
                        <p className="text-[12.5px] text-[#1D1D1F] dark:text-[#E5E5EA] leading-relaxed">
                          <FormattedSciText text={decoderAnalysis.examinerSummary} />
                        </p>
                        <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08] border-y border-black/[0.06] dark:border-white/[0.08]">
                          {decoderAnalysis.markBreakdown.map((item, idx) => (
                            <div
                              key={`${item.code}-${idx}`}
                              className="py-2.5 flex items-start gap-2.5 text-[12px]"
                            >
                              {item.awarded ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#34C759] dark:text-[#30D158] shrink-0 mt-0.5" />
                              ) : (
                                <XCircle className="h-3.5 w-3.5 text-[#FF3B30] dark:text-[#FF453A] shrink-0 mt-0.5" />
                              )}
                              <span className="font-mono font-bold text-[#0071E3] dark:text-[#0A84FF] w-6 shrink-0">
                                {item.code}
                              </span>
                              <span className="text-[#1D1D1F] dark:text-[#F5F5F7] leading-relaxed">
                                <FormattedSciText text={item.reason} />
                              </span>
                            </div>
                          ))}
                        </div>
                        {decoderAnalysis.modelAnswer && (
                          <div className="text-[12px] leading-relaxed">
                            <span className="font-semibold text-[#6E6E73] dark:text-[#98989D] block mb-1">
                              Full-Mark Model Answer
                            </span>
                            <span className="text-[#1D1D1F] dark:text-[#F5F5F7]">
                              <FormattedSciText text={decoderAnalysis.modelAnswer} />
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {rightTab === 'scratchpad' && (
                  <div className="flex-1 min-h-0 flex flex-col p-4 sm:p-5 gap-3">
                    <div className="flex items-center justify-between text-[11.5px] text-[#6E6E73] dark:text-[#98989D]">
                      <span className="inline-flex items-center gap-1.5">
                        <PenLine className="h-3.5 w-3.5" />
                        <span>Auto-saved locally for {scratchpadKey}</span>
                      </span>
                      {scratchpadText.length > 0 && (
                        <button
                          type="button"
                          onClick={() => onSaveScratchpad(scratchpadKey, '')}
                          className="text-[#6E6E73] hover:text-[#FF3B30] transition-colors"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <textarea
                      value={scratchpadText}
                      onChange={(e) => onSaveScratchpad(scratchpadKey, e.target.value)}
                      placeholder="Jot down your working steps, formulas, tricky question numbers (e.g., Q4b — forgot units), or answers to check against the Mark Scheme..."
                      className="flex-1 min-h-[240px] w-full resize-none rounded-[16px] bg-white dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.12] p-4 text-[13.5px] leading-relaxed text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                    />
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setStudentAnswer(scratchpadText);
                          setRightTab('decoder');
                        }}
                        disabled={!scratchpadText.trim()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-4 py-1.5 text-[12px] font-semibold text-white disabled:opacity-40 hover:bg-[#0077ED] transition-colors"
                      >
                        <ScanText className="h-3.5 w-3.5" />
                        <span>Send Notes to Mark-Scheme Decoder</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
}
