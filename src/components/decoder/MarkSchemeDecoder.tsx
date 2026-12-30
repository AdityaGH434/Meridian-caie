import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  Upload,
  X,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Loader2,
  BookOpen,
  RotateCcw,
  Plus,
  FileUp,
  ChevronDown,
} from 'lucide-react';
import { SUBJECTS, getTopicById } from '../../data/subjects';
import type {
  DecoderAnalysis,
  SubjectCode,
} from '../../types/caie';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import { FormattedSciText } from '../ui/FormattedSciText';
import { ModalShell } from '../ui/ModalShell';

export interface DecoderPrefill {
  subject: SubjectCode;
  paperCode: string;
  topicId: string;
  marksAvailable: number;
  questionText: string;
  markSchemeText: string;
  studentAnswer?: string;
  imageDataUrl?: string;
  imageMimeType?: string;
  imageSourceLabel?: string;
}

interface MarkSchemeDecoderProps {
  activeSubject: SubjectCode;
  isActive?: boolean;
  prefill: DecoderPrefill | null;
  prefillRequestId?: number;
  onClearPrefill: () => void;
  onRecordResult: (
    topicId: string,
    subject: SubjectCode,
    marksEarned: number,
    marksAvailable: number
  ) => void;
  onOpenLocalPdf?: () => void;
}

export function MarkSchemeDecoder({
  activeSubject,
  isActive = true,
  prefill,
  prefillRequestId = 0,
  onClearPrefill,
  onRecordResult,
  onOpenLocalPdf,
}: MarkSchemeDecoderProps) {
  // Optional metadata carried ONLY from a real prefill (e.g. a real paper/PDF question)
  const [paperCode, setPaperCode] = useState(prefill?.paperCode || '');
  const [topicId, setTopicId] = useState(prefill?.topicId || '');
  const [prefillSubject, setPrefillSubject] = useState<SubjectCode | ''>(prefill?.subject || '');
  const [marksAvailable, setMarksAvailable] = useState<number | null>(
    prefill?.marksAvailable && prefill.marksAvailable > 0 ? prefill.marksAvailable : null
  );
  const [questionText, setQuestionText] = useState(
    prefill?.questionText || ''
  );
  const [markSchemeText, setMarkSchemeText] = useState(
    prefill?.markSchemeText || ''
  );
  const [showCustomMs, setShowCustomMs] = useState(Boolean(prefill?.markSchemeText));
  const [studentAnswer, setStudentAnswer] = useState(
    prefill?.studentAnswer || ''
  );

  // Image / Camera capture state
  const [capturedImage, setCapturedImage] = useState<{
    dataUrl: string;
    mimeType: string;
    sourceLabel: string;
  } | null>(prefill?.imageDataUrl ? {
    dataUrl: prefill.imageDataUrl,
    mimeType: prefill.imageMimeType || 'image/png',
    sourceLabel: prefill.imageSourceLabel || 'PDF crop',
  } : null);

  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const msFileInputRef = useRef<HTMLInputElement | null>(null);
  const lastAppliedPrefillReqIdRef = useRef<number>(0);

  // Separate custom Mark Scheme image state (never overwrites student working image)
  const MAX_MS_FILE_BYTES = 10 * 1024 * 1024;
  const [markSchemeImage, setMarkSchemeImage] = useState<{
    dataUrl: string;
    previewUrl: string;
    mimeType: string;
    sourceLabel: string;
  } | null>(null);
  const [msImageError, setMsImageError] = useState<string | null>(null);
  const msPreviewUrlRef = useRef<string | null>(null);

  const clearMarkSchemeImage = useCallback(() => {
    if (msPreviewUrlRef.current) {
      URL.revokeObjectURL(msPreviewUrlRef.current);
      msPreviewUrlRef.current = null;
    }
    setMarkSchemeImage(null);
    setMsImageError(null);
    if (msFileInputRef.current) {
      msFileInputRef.current.value = '';
    }
  }, []);

  // Analysis & Load menu state
  const [loading, setLoading] = useState(false);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const loadingSteps = [
    'Reading question & command words...',
    'Checking mark-scheme points...',
    'Auditing student working & keywords...',
  ];

  useEffect(() => {
    if (!loading) {
      setLoadingStepIndex(0);
      return;
    }
    const timer = setInterval(() => {
      setLoadingStepIndex((prev) => (prev + 1) % loadingSteps.length);
    }, 550);
    return () => clearInterval(timer);
  }, [loading, loadingSteps.length]);

  const [loadMenuOpen, setLoadMenuOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<DecoderAnalysis | null>(null);
  const loadMenuRef = useRef<HTMLDivElement | null>(null);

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

  const compressImageToJpeg = async (dataUrl: string, maxDim = 1280, quality = 0.78): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  };

  // Apply incoming prefill once per monotonic request ID (supports resending the exact same page twice without overwriting later edits on tab switches)
  useEffect(() => {
    if (!prefill || prefillRequestId <= 0) return;
    if (prefillRequestId === lastAppliedPrefillReqIdRef.current) return;
    lastAppliedPrefillReqIdRef.current = prefillRequestId;

    setPaperCode(prefill.paperCode || '');
    setTopicId(prefill.topicId || '');
    setPrefillSubject(prefill.subject || '');
    setMarksAvailable(
      prefill.marksAvailable && prefill.marksAvailable > 0 ? prefill.marksAvailable : null
    );
    setQuestionText(prefill.questionText);
    setMarkSchemeText(prefill.markSchemeText);
    setShowCustomMs(Boolean(prefill.markSchemeText));
    setStudentAnswer(prefill.studentAnswer || '');
    if (prefill.imageDataUrl) {
      compressImageToJpeg(prefill.imageDataUrl, 1280, 0.78).then((compressed) => {
        setCapturedImage({
          dataUrl: compressed,
          mimeType: 'image/jpeg',
          sourceLabel: prefill.imageSourceLabel || 'PDF question crop',
        });
      });
    } else {
      setCapturedImage(null);
    }
    setAnalysis(null);
    setErrorMsg(null);
    onClearPrefill();
  }, [prefill, prefillRequestId, onClearPrefill]);

  // Stop live camera & dismiss menus whenever the Decoder tab becomes hidden
  useEffect(() => {
    if (!isActive) {
      stopCamera();
      setLoadMenuOpen(false);
    }
  }, [isActive, stopCamera]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (msPreviewUrlRef.current) {
        URL.revokeObjectURL(msPreviewUrlRef.current);
        msPreviewUrlRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isActive || !loadMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (loadMenuRef.current && !loadMenuRef.current.contains(e.target as Node)) {
        setLoadMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLoadMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isActive, loadMenuOpen]);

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
      setCameraError('Camera access is not supported in this browser. Use Upload Photo instead.');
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
        setCameraError(
          'Camera permission was denied or no camera was detected. Use Upload Photo to attach handwritten working.'
        );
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
    setCameraError(null);
    setIsCameraReady(false);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Camera access is not supported in this browser. Use Upload Photo instead.');
      return;
    }
    setCameraOpen(true);
  };

  const takeSnapshot = async () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const rawDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    const compressed = await compressImageToJpeg(rawDataUrl, 1280, 0.78);
    setCapturedImage({
      dataUrl: compressed,
      mimeType: 'image/jpeg',
      sourceLabel: 'Camera capture',
    });
    stopCamera();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid image file (PNG, JPG, or WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const compressed = await compressImageToJpeg(reader.result, 1280, 0.78);
        setCapturedImage({
          dataUrl: compressed,
          mimeType: 'image/jpeg',
          sourceLabel: file.name,
        });
        setErrorMsg(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const compressImageFileToJpeg = async (
    file: File,
    maxDim = 1280,
    quality = 0.78
  ): Promise<{ dataUrl: string; previewUrl: string; mimeType: string }> => {
    const rawObjectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Could not decode image file.'));
        el.src = rawObjectUrl;
      });

      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, w);
      canvas.height = Math.max(1, h);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Canvas compression unavailable.');
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/jpeg', quality)
      );
      const previewUrl = blob ? URL.createObjectURL(blob) : dataUrl;
      return { dataUrl, previewUrl, mimeType: 'image/jpeg' };
    } finally {
      URL.revokeObjectURL(rawObjectUrl);
    }
  };

  const attachMarkSchemeImageFile = async (file: File, sourceLabel?: string) => {
    if (!file.type.startsWith('image/')) {
      setMsImageError('Please upload a valid image file (PNG, JPG, WEBP, or GIF).');
      return;
    }
    if (file.type === 'image/svg+xml') {
      setMsImageError('SVG files are not supported. Upload a PNG, JPG, or WEBP screenshot.');
      return;
    }
    if (file.size > MAX_MS_FILE_BYTES) {
      setMsImageError(
        'Mark-scheme image exceeds the 10 MB limit. Please upload a smaller screenshot or photo.'
      );
      return;
    }
    try {
      const compressed = await compressImageFileToJpeg(file, 1280, 0.78);
      if (msPreviewUrlRef.current) {
        URL.revokeObjectURL(msPreviewUrlRef.current);
      }
      msPreviewUrlRef.current = compressed.previewUrl.startsWith('blob:')
        ? compressed.previewUrl
        : null;
      setMarkSchemeImage({
        dataUrl: compressed.dataUrl,
        previewUrl: compressed.previewUrl,
        mimeType: compressed.mimeType,
        sourceLabel: sourceLabel || file.name || 'Mark-scheme screenshot',
      });
      setMsImageError(null);
    } catch {
      setMsImageError('Could not read that mark-scheme image. Please try another file.');
    }
  };

  const handleMsFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await attachMarkSchemeImageFile(file);
    e.target.value = '';
  };

  const handleMsPaste = async (e: React.ClipboardEvent<HTMLDivElement>) => {
    if (!showCustomMs) return;
    const items = Array.from(e.clipboardData?.items ?? []);
    const imageItem = items.find((item) => item.kind === 'file' && item.type.startsWith('image/'));
    if (!imageItem) return;
    const file = imageItem.getAsFile();
    if (!file) return;
    e.preventDefault();
    e.stopPropagation();
    await attachMarkSchemeImageFile(file, 'Pasted MS screenshot');
  };

  const handleGrade = async () => {
    if (!questionText.trim() && !capturedImage) {
      setErrorMsg('Please enter an exam question or attach a photo/PDF crop containing the question.');
      return;
    }
    if (!studentAnswer.trim() && !capturedImage) {
      setErrorMsg('Please type your answer or attach a photo of your handwritten working.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const selectedTopic = topicId ? getTopicById(topicId) : undefined;
      const response = await fetch('/api/analyze-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectCode: prefillSubject || '',
          topicId: topicId || '',
          paperCode: paperCode || '',
          questionText,
          markSchemeText,
          studentAnswer,
          ...(marksAvailable != null ? { marksAvailable } : {}),
          imageBase64: capturedImage?.dataUrl,
          imageMimeType: capturedImage?.mimeType,
          ...(markSchemeImage
            ? {
                markSchemeImage: {
                  base64: markSchemeImage.dataUrl,
                  mimeType: markSchemeImage.mimeType,
                },
              }
            : {}),
          examinerTraps: selectedTopic?.examinerTraps ?? [],
          requiredKeywords: selectedTopic?.requiredKeywords ?? [],
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setErrorMsg(
          payload?.error || 'Could not grade this answer right now. Please try again.'
        );
        return;
      }

      const result = payload.analysis as DecoderAnalysis;
      setAnalysis(result);
      const resolvedTopicId = result.detectedTopicId || topicId || '';
      const resolvedSubject = result.detectedSubjectCode || prefillSubject || activeSubject;
      if (!result.isSample) {
        onRecordResult(
          resolvedTopicId,
          resolvedSubject,
          result.marksAwarded,
          result.marksAvailable
        );
      }
    } catch {
      setErrorMsg('Network error reaching the mark-scheme evaluation endpoint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const activeTopic = analysis?.detectedTopicId ? getTopicById(analysis.detectedTopicId) : undefined;
  const detectedSubjectCode = analysis?.detectedSubjectCode || activeTopic?.subject;
  const detectedSubjectMeta = detectedSubjectCode ? SUBJECTS[detectedSubjectCode] : undefined;
  const detectedChapterLabel = activeTopic
    ? `${activeTopic.code} ${activeTopic.title}`
    : analysis?.detectedChapter || '';

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-4">
      {/* Sleek Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="font-display text-xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap">
            Mark-Scheme Decoder
          </h1>
          <span className="hidden md:inline text-[13px] text-[#6E6E73] dark:text-[#98989D] truncate">
            Strict M / A / B Cambridge examiner audit
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div ref={loadMenuRef} className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={loadMenuOpen}
              onClick={() => setLoadMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-all shadow-[0_4px_14px_rgba(0,113,227,0.25),inset_0_1px_0.5px_rgba(255,255,255,0.4)] cursor-pointer whitespace-nowrap"
            >
              <FileUp className="h-3.5 w-3.5" />
              <span>Load Question from Paper / PDF</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-85" />
            </button>

            {loadMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-11 w-68 rounded-[16px] bg-white dark:bg-[#2C2C2E] border border-black/[0.08] dark:border-white/[0.12] shadow-xl p-1.5 z-40"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setLoadMenuOpen(false);
                    fileInputRef.current?.click();
                  }}
                  className="w-full flex items-center gap-2.5 rounded-[11px] px-3 py-2 text-left text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.1] cursor-pointer"
                >
                  <Upload className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
                  <div>
                    <div>Upload Question Photo / Crop</div>
                    <div className="text-[11px] font-normal text-[#8E8E93]">
                      PNG, JPG, or screenshot
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setLoadMenuOpen(false);
                    openCamera();
                  }}
                  className="w-full flex items-center gap-2.5 rounded-[11px] px-3 py-2 text-left text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.1] cursor-pointer"
                >
                  <Camera className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
                  <div>
                    <div>Photograph Real Question</div>
                    <div className="text-[11px] font-normal text-[#8E8E93]">
                      Use camera to snap paper
                    </div>
                  </div>
                </button>
                {onOpenLocalPdf && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setLoadMenuOpen(false);
                      onOpenLocalPdf();
                    }}
                    className="w-full flex items-center gap-2.5 rounded-[11px] px-3 py-2 text-left text-[12.5px] font-medium text-[#1D1D1F] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.1] cursor-pointer"
                  >
                    <FileUp className="h-4 w-4 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
                    <div>
                      <div>Open Local PDF Workspace</div>
                      <div className="text-[11px] font-normal text-[#8E8E93]">
                        Send visible page or extracted Q
                      </div>
                    </div>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Clean 2-Column Liquid Glass Bento Layout */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* Left Bento Card */}
        <LiquidGlassCard
          as="section"
          variant="light"
          hoverLift={false}
          className="rounded-[22px] flex flex-col min-h-0"
        >
          <div className="relative z-10 flex-1 min-h-0 overflow-y-auto p-6 space-y-4">
            {(paperCode || marksAvailable != null) && (
              <div className="flex flex-wrap items-center gap-2">
                {paperCode && (
                  <span className="inline-flex items-center rounded-full bg-black/[0.05] dark:bg-white/[0.09] px-3 py-1 font-mono text-[11.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {paperCode}
                  </span>
                )}
                {marksAvailable != null && (
                  <span className="inline-flex items-center rounded-full bg-[#0071E3]/10 dark:bg-[#0A84FF]/18 px-3 py-1 font-mono text-[11.5px] font-semibold text-[#0071E3] dark:text-[#64D2FF] tabular-nums">
                    {marksAvailable} {marksAvailable === 1 ? 'mark' : 'marks'}
                  </span>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="decoder-question"
                className="block text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1"
              >
                Exam Question (or leave blank if attached in photo)
              </label>
              <textarea
                id="decoder-question"
                rows={4}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="Drop/snap a photo below or paste a real exam question — Subject, Chapter, and Total Marks are auto-detected on audit..."
                className="w-full resize-none rounded-[12px] bg-black/[0.035] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] p-3 text-[13px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
              />
            </div>

            {/* Collapsed Mark Scheme Snippet Toggle */}
            <div>
              {!showCustomMs ? (
                <button
                  type="button"
                  onClick={() => setShowCustomMs(true)}
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0071E3] dark:text-[#0A84FF] hover:underline cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Custom Mark Scheme +</span>
                </button>
              ) : (
                <div
                  tabIndex={-1}
                  onPaste={handleMsPaste}
                  className="space-y-2 rounded-[14px] bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.09] p-3 focus:outline-none focus-within:ring-2 focus-within:ring-[#0071E3]/40 dark:focus-within:ring-[#0A84FF]/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="decoder-ms"
                      className="block text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D]"
                    >
                      Official Mark Scheme Snippet
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCustomMs(false);
                        setMarkSchemeText('');
                        clearMarkSchemeImage();
                      }}
                      className="text-[11px] text-[#8E8E93] hover:text-[#FF3B30] cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>

                  <textarea
                    id="decoder-ms"
                    rows={2}
                    value={markSchemeText}
                    onChange={(e) => setMarkSchemeText(e.target.value)}
                    placeholder="Paste official M/A/B marking points, or paste/upload a mark-scheme screenshot below..."
                    className="w-full resize-none rounded-[12px] bg-black/[0.035] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] p-3 font-mono text-[11.5px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => msFileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-3 py-1.5 text-[11.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>Upload MS Photo / Screenshot</span>
                    </button>
                    <input
                      ref={msFileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleMsFileUpload}
                      className="hidden"
                    />
                    <span className="text-[10.5px] text-[#8E8E93]">
                      Paste image while focused here (max 10 MB)
                    </span>
                  </div>

                  {msImageError && (
                    <div
                      role="alert"
                      className="rounded-[10px] bg-[#FF3B30]/10 border border-[#FF3B30]/20 px-2.5 py-1.5 text-[11.5px] text-[#C62828] dark:text-[#FF6961] flex items-start gap-1.5"
                    >
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>{msImageError}</span>
                    </div>
                  )}

                  {markSchemeImage && (
                    <div className="rounded-[10px] bg-white/70 dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.1] p-2 flex items-center gap-2.5">
                      <img
                        src={markSchemeImage.previewUrl}
                        alt="Attached custom mark scheme preview"
                        className="h-12 w-12 object-contain bg-white border border-black/[0.08] dark:border-white/[0.12] rounded-[6px] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-[11.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                          {markSchemeImage.sourceLabel}
                        </div>
                        <div className="text-[10.5px] text-[#6E6E73] dark:text-[#98989D]">
                          Authoritative mark-scheme image attached
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={clearMarkSchemeImage}
                        aria-label="Remove mark-scheme image"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#8E8E93] hover:text-[#FF3B30] hover:bg-black/[0.05] dark:hover:bg-white/[0.1] cursor-pointer shrink-0"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Camera / Upload Controls */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                  Your Working (Photo, PDF Crop, or Typed)
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={openCamera}
                    className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-3 py-1.5 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    <span>Open Camera</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-3 py-1.5 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Photo</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
              </div>

              {cameraError && (
                <div className="rounded-[12px] bg-[#FF9F0A]/10 border border-[#FF9F0A]/25 px-3 py-2 text-[12px] text-[#9A5B00] dark:text-[#FFD60A] flex items-start gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>{cameraError}</span>
                </div>
              )}

              {capturedImage && (
                <div className="rounded-[12px] bg-black/[0.03] dark:bg-white/[0.06] border border-black/[0.05] dark:border-white/[0.08] p-2.5 flex items-center gap-3">
                  <img
                    src={capturedImage.dataUrl}
                    alt="Uploaded student working or PDF crop"
                    referrerPolicy="no-referrer"
                    className="h-16 w-14 object-contain object-top bg-white border border-black/[0.08] dark:border-white/[0.12] rounded-[8px] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                      {capturedImage.sourceLabel}
                    </div>
                    <div className="text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                      Ready for vision grading &amp; question extraction
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCapturedImage(null)}
                    aria-label="Remove attached image"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#8E8E93] hover:text-[#FF3B30] hover:bg-black/[0.05] dark:hover:bg-white/[0.1] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <textarea
                aria-label="Your typed answer"
                rows={3}
                value={studentAnswer}
                onChange={(e) => setStudentAnswer(e.target.value)}
                placeholder="Write your answer, mechanism notes, derivation, or essay paragraph..."
                className="w-full resize-none rounded-[12px] bg-black/[0.035] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] p-3 text-[13px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-[12px] bg-[#FF3B30]/10 border border-[#FF3B30]/20 px-3.5 py-2.5 text-[12px] text-[#C62828] dark:text-[#FF6961] flex items-start gap-2"
              >
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Pinned Action Bar */}
          <div className="relative z-10 shrink-0 px-6 py-3.5 border-t border-black/[0.06] dark:border-white/[0.09] bg-white/65 dark:bg-white/[0.04] backdrop-blur-md flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setPaperCode('');
                setTopicId('');
                setPrefillSubject('');
                setMarksAvailable(null);
                setQuestionText('');
                setMarkSchemeText('');
                clearMarkSchemeImage();
                setShowCustomMs(false);
                setStudentAnswer('');
                setCapturedImage(null);
                setAnalysis(null);
                setErrorMsg(null);
              }}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#98989D] dark:hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={handleGrade}
              className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-6 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] disabled:opacity-60 transition-all shadow-[0_6px_18px_rgba(0,113,227,0.3),inset_0_1px_0.5px_rgba(255,255,255,0.4)] cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Auditing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Run Examiner Audit</span>
                </>
              )}
            </button>
          </div>
        </LiquidGlassCard>

        {/* Right Bento Card: Structured M/A/B Breakdown & Scannable Bullet Summary */}
        <LiquidGlassCard
          as="section"
          variant="light"
          hoverLift={false}
          className="rounded-[22px] flex flex-col min-h-0"
        >
          <div className="relative z-10 flex-1 min-h-0 overflow-y-auto p-6 space-y-5">
            {loading ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-16">
                <Loader2 className="h-8 w-8 animate-spin text-[#0071E3] dark:text-[#0A84FF]" />
                <div className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {loadingSteps[loadingStepIndex]}
                </div>
                <p className="text-[12px] text-[#6E6E73] dark:text-[#98989D] max-w-xs">
                  Checking M/A/B allocation, mandatory keywords, and common trap guard criteria.
                </p>
              </div>
            ) : !analysis ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 max-w-sm mx-auto py-16">
                <div className="h-12 w-12 rounded-2xl bg-black/[0.04] dark:bg-white/[0.08] flex items-center justify-center text-[#6E6E73] dark:text-[#98989D]">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div className="text-[16px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Ready for strict CAIE grading
                </div>
                <p className="text-[13px] leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                  Click <span className="font-semibold text-[#0071E3] dark:text-[#0A84FF]">Load Question from Paper / PDF</span> above or paste a real exam question and working to inspect exact M / A / B mark awards.
                </p>
              </div>
            ) : (
              <>
                {/* Score Header */}
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
                  <div className="space-y-2 min-w-0 pr-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="font-semibold text-[#0071E3] dark:text-[#0A84FF]">
                        Examiner Audit Complete
                      </span>
                      {detectedSubjectCode && (
                        <span className="inline-flex items-center rounded-full bg-black/[0.06] dark:bg-white/[0.12] px-2.5 py-0.5 font-mono font-semibold text-[#1D1D1F] dark:text-white whitespace-nowrap">
                          {detectedSubjectCode}
                          {detectedSubjectMeta ? ` ${detectedSubjectMeta.shortName}` : ''}
                        </span>
                      )}
                      {detectedChapterLabel && (
                        <span className="inline-flex items-center rounded-full bg-[#0071E3]/10 dark:bg-[#0A84FF]/18 px-2.5 py-0.5 font-medium text-[#0071E3] dark:text-[#64D2FF] max-w-full truncate">
                          {detectedChapterLabel}
                        </span>
                      )}
                      <span className="inline-flex items-center rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-2.5 py-0.5 font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums whitespace-nowrap">
                        {analysis.marksAvailable} {analysis.marksAvailable === 1 ? 'mark' : 'marks'}
                      </span>
                    </div>
                    {/* Scannable Bullet Points for Summary */}
                    <ul className="space-y-1 text-[13px] text-[#1D1D1F] dark:text-[#F5F5F7] list-disc list-inside">
                      {analysis.examinerSummary
                        .split(/(?<=[.!?])\s+/)
                        .filter(Boolean)
                        .map((sentence, sIdx) => (
                          <li key={sIdx} className="leading-relaxed">
                            <FormattedSciText text={sentence} />
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div className="text-right shrink-0 tabular-nums">
                    <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                      Marks
                    </div>
                    <div className="font-display text-[28px] leading-none font-bold text-[#1D1D1F] dark:text-white mt-0.5">
                      {analysis.marksAwarded}
                      <span className="text-[16px] font-medium text-[#8E8E93]">
                        /{analysis.marksAvailable}
                      </span>
                    </div>
                  </div>
                </div>

                {/* M / A / B Mark Breakdown */}
                <div className="space-y-2.5">
                  <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                    Mark Breakdown (M / A / B)
                  </h2>
                  <div className="space-y-2.5">
                    {analysis.markBreakdown.map((item, idx) => (
                      <div
                        key={`${item.code}-${idx}`}
                        className={`rounded-[16px] p-4 flex items-start gap-3 border transition-colors ${
                          item.awarded
                            ? 'bg-[#34C759]/[0.07] dark:bg-[#30D158]/[0.11] border-[#34C759]/25 dark:border-[#30D158]/30 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.6),0_3px_12px_-6px_rgba(52,199,89,0.28)]'
                            : 'bg-[#FF3B30]/[0.06] dark:bg-[#FF453A]/[0.1] border-[#FF3B30]/22 dark:border-[#FF453A]/28 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.45)]'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold border shrink-0 mt-0.5 ${
                            item.awarded
                              ? 'bg-[#34C759]/16 dark:bg-[#30D158]/22 border-[#34C759]/35 dark:border-[#30D158]/40 text-[#1D7A36] dark:text-[#4DE074] shadow-[0_0_10px_rgba(52,199,89,0.22),inset_0_1px_0_rgba(255,255,255,0.65)]'
                              : 'bg-[#FF3B30]/14 dark:bg-[#FF453A]/22 border-[#FF3B30]/30 dark:border-[#FF453A]/35 text-[#C62828] dark:text-[#FF6961] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]'
                          }`}
                        >
                          {item.awarded ? (
                            <CheckCircle2 className="h-3 w-3 shrink-0" />
                          ) : (
                            <XCircle className="h-3 w-3 shrink-0" />
                          )}
                          {item.code}
                        </span>
                        <div className="min-w-0 flex-1 text-[12.5px] leading-relaxed">
                          <span
                            className={`font-semibold mr-1.5 ${
                              item.awarded
                                ? 'text-[#1D7A36] dark:text-[#4DE074]'
                                : 'text-[#C62828] dark:text-[#FF6961]'
                            }`}
                          >
                            {item.awarded ? 'Awarded' : 'Lost'}
                          </span>
                          <span className="text-[#2C2C2E] dark:text-[#E5E5EA]">
                            <FormattedSciText text={item.reason} />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Keyword Audit */}
                <div className="space-y-2.5">
                  <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                    Keyword Highlights
                  </h2>
                  <div className="divide-y divide-black/[0.05] dark:divide-white/[0.07] rounded-[16px] bg-white/50 dark:bg-white/[0.03] border border-white/65 dark:border-white/[0.08] px-4 py-1.5">
                    {analysis.keywordAudit.map((kw, idx) => (
                      <div
                        key={`${kw.term}-${idx}`}
                        className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2 sm:gap-4 text-[12px] py-2.5"
                      >
                        <div className="flex items-start gap-2 min-w-0">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold border shrink-0 whitespace-nowrap ${
                              kw.status === 'accepted'
                                ? 'bg-[#34C759]/12 border-[#34C759]/25 text-[#1D7A36] dark:bg-[#30D158]/16 dark:border-[#30D158]/30 dark:text-[#4DE074]'
                                : 'bg-[#FF3B30]/10 border-[#FF3B30]/25 text-[#C62828] dark:bg-[#FF453A]/15 dark:border-[#FF453A]/30 dark:text-[#FF6961]'
                            }`}
                          >
                            {kw.status === 'accepted' ? 'Accepted' : 'Missing'}
                          </span>
                          <span className="font-mono font-medium text-[#1D1D1F] dark:text-[#F5F5F7] pt-0.5">
                            <FormattedSciText text={kw.term} />
                          </span>
                        </div>
                        <span className="text-[#6E6E73] dark:text-[#98989D] sm:text-right sm:max-w-[52%] pt-0.5 leading-snug">
                          <FormattedSciText text={kw.note} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Why Examiners Reject This */}
                <div className="rounded-[16px] bg-[#FF9F0A]/[0.09] dark:bg-[#FF9F0A]/[0.13] border border-[#FF9F0A]/30 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.5),0_4px_16px_-6px_rgba(255,159,10,0.22)] p-5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#9A5B00] dark:text-[#FFD60A]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>Why Examiners Reject This</span>
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-[#3A3A3C] dark:text-[#F5F5F7]">
                    <FormattedSciText text={analysis.rejectionReason} />
                  </p>
                </div>

                {/* Full-Mark Model Answer */}
                <div className="rounded-[16px] bg-[#34C759]/[0.06] dark:bg-[#30D158]/[0.08] border border-[#34C759]/20 dark:border-[#30D158]/22 p-5 space-y-1.5">
                  <h2 className="text-[12px] font-semibold text-[#1D7A36] dark:text-[#4DE074]">
                    Full-Mark Model Answer
                  </h2>
                  <p className="text-[13px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                    <FormattedSciText text={analysis.modelAnswer} />
                  </p>
                </div>
              </>
            )}
          </div>
        </LiquidGlassCard>
      </div>

      {/* WebRTC Camera Capture Modal */}
      {cameraOpen && (
        <ModalShell
          ariaLabel="Capture handwritten working"
          isActive={isActive}
          onClose={stopCamera}
          cardClassName="w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl bg-zinc-900 border border-white/10 shadow-2xl"
        >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <span className="text-[14px] font-semibold text-white">
                Capture Handwritten Working / Question
              </span>
              <button
                type="button"
                onClick={stopCamera}
                aria-label="Close camera"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                onLoadedMetadata={() => setIsCameraReady(true)}
                onCanPlay={() => setIsCameraReady(true)}
                onPlaying={() => setIsCameraReady(true)}
                className="h-full w-full object-cover"
              />
              {!isCameraReady && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-white text-[13px] gap-2 p-4 text-center">
                  {cameraError ? (
                    <div className="flex flex-col items-center gap-2 text-rose-300">
                      <AlertTriangle className="h-6 w-6 text-rose-400" />
                      <span className="text-[12.5px] max-w-sm">{cameraError}</span>
                    </div>
                  ) : (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      <span>Starting camera...</span>
                    </>
                  )}
                </div>
              )}
            </div>
            <div className="flex items-center justify-end gap-2 px-5 py-3.5 border-t border-white/10">
              <button
                type="button"
                onClick={stopCamera}
                className="rounded-full bg-white/10 px-4 py-1.5 text-[12.5px] font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={takeSnapshot}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0A84FF] px-4 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#409CFF] transition-colors cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Take Photo</span>
              </button>
            </div>
        </ModalShell>
      )}
    </div>
  );
}
