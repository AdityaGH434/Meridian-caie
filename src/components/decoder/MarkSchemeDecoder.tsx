import React, { useEffect, useRef, useState } from 'react';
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
} from 'lucide-react';
import { DECODER_SAMPLES } from '../../data/decoderSamples';
import { SUBJECTS, getTopicById } from '../../data/subjects';
import type {
  DecoderAnalysis,
  DecoderSample,
  SubjectCode,
} from '../../types/caie';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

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
  prefill: DecoderPrefill | null;
  onClearPrefill: () => void;
  onRecordResult: (
    topicId: string,
    subject: SubjectCode,
    marksEarned: number,
    marksAvailable: number
  ) => void;
}

export function MarkSchemeDecoder({
  activeSubject,
  prefill,
  onClearPrefill,
  onRecordResult,
}: MarkSchemeDecoderProps) {
  const subjectMeta = SUBJECTS[activeSubject];

  const [paperCode, setPaperCode] = useState(prefill?.paperCode || DECODER_SAMPLES[0].paperCode);
  const [topicId, setTopicId] = useState(prefill?.topicId || DECODER_SAMPLES[0].topicId);
  const [marksAvailable, setMarksAvailable] = useState(prefill?.marksAvailable || 4);
  const [questionText, setQuestionText] = useState(
    prefill?.questionText || DECODER_SAMPLES[0].questionText
  );
  const [markSchemeText, setMarkSchemeText] = useState(
    prefill?.markSchemeText || DECODER_SAMPLES[0].markSchemeText
  );
  const [studentAnswer, setStudentAnswer] = useState(
    prefill ? '' : DECODER_SAMPLES[0].studentAnswer
  );

  // Image / Camera capture state (permission ONLY requested inside openCamera)
  const [capturedImage, setCapturedImage] = useState<{
    dataUrl: string;
    mimeType: string;
    sourceLabel: string;
  } | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Analysis state
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<DecoderAnalysis | null>(
    prefill ? null : DECODER_SAMPLES[0].sampleAnalysis
  );

  useEffect(() => {
    if (prefill) {
      setPaperCode(prefill.paperCode);
      setTopicId(prefill.topicId);
      setMarksAvailable(prefill.marksAvailable);
      setQuestionText(prefill.questionText);
      setMarkSchemeText(prefill.markSchemeText);
      setStudentAnswer(prefill.studentAnswer || '');
      setCapturedImage(
        prefill.imageDataUrl
          ? {
              dataUrl: prefill.imageDataUrl,
              mimeType: prefill.imageMimeType || 'image/png',
              sourceLabel: prefill.imageSourceLabel || 'PDF question crop',
            }
          : null
      );
      setAnalysis(null);
      setErrorMsg(null);
      onClearPrefill();
    }
  }, [prefill, onClearPrefill]);

  // Keep syllabus topic selector synced if active subject changes externally
  useEffect(() => {
    const belongs = subjectMeta.topics.some((t) => t.id === topicId);
    if (!belongs && subjectMeta.topics[0] && !analysis?.isSample) {
      setTopicId(subjectMeta.topics[0].id);
    }
  }, [activeSubject, subjectMeta.topics, topicId, analysis?.isSample]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
  };

  const openCamera = async () => {
    setCameraError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Camera access is not supported in this browser. Use Upload Photo instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      setCameraOpen(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      });
    } catch {
      setCameraError(
        'Camera permission was denied or no camera was detected. Use Upload Photo to attach handwritten working.'
      );
    }
  };

  const takeSnapshot = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    setCapturedImage({
      dataUrl,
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
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCapturedImage({
          dataUrl: reader.result,
          mimeType: file.type,
          sourceLabel: file.name,
        });
        setErrorMsg(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const loadSample = (sample: DecoderSample) => {
    setPaperCode(sample.paperCode);
    setTopicId(sample.topicId);
    setMarksAvailable(sample.marksAvailable);
    setQuestionText(sample.questionText);
    setMarkSchemeText(sample.markSchemeText);
    setStudentAnswer(sample.studentAnswer);
    setCapturedImage(null);
    setErrorMsg(null);
    setAnalysis(sample.sampleAnalysis);
  };

  const handleGrade = async () => {
    if (!questionText.trim()) {
      setErrorMsg('Please enter the exam question before grading.');
      return;
    }
    if (!studentAnswer.trim() && !capturedImage) {
      setErrorMsg('Please type your answer or attach a photo of your handwritten working.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const selectedTopic = getTopicById(topicId);
      const response = await fetch('/api/analyze-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectCode: activeSubject,
          topicId,
          paperCode,
          questionText,
          markSchemeText,
          studentAnswer,
          marksAvailable,
          imageBase64: capturedImage?.dataUrl,
          imageMimeType: capturedImage?.mimeType,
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
      onRecordResult(
        result.detectedTopicId || topicId,
        activeSubject,
        result.marksAwarded,
        result.marksAvailable
      );
    } catch {
      setErrorMsg('Network error reaching the AI examiner endpoint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const activeTopic = getTopicById(analysis?.detectedTopicId || topicId);
  const currentTopicInSubject = subjectMeta.topics.some((t) => t.id === topicId);

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3.5">
      {/* Compact Header + Worked Example Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <h1 className="font-display text-[24px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
            Mark-Scheme Decoder
          </h1>
          <span className="hidden md:inline text-[13px] text-[#6E6E73] dark:text-[#98989D] truncate">
            Strict M / A / B Cambridge examiner audit
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          <span className="text-[12px] text-[#6E6E73] dark:text-[#98989D] mr-0.5 whitespace-nowrap">
            Examples:
          </span>
          {DECODER_SAMPLES.map((sample) => {
            const shortLabel =
              sample.id === 'sample-sn2'
                ? 'SN2'
                : sample.id === 'sample-econ-ped'
                  ? 'PED'
                  : 'SI Units';
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => loadSample(sample)}
                className="liquid-glass-pill rounded-full px-3 py-1 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-white/90 dark:hover:bg-white/[0.16] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-mono text-[11px] text-[#6E6E73] dark:text-[#98989D] mr-1">
                  {sample.subject}
                </span>
                {shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean 2-Column Liquid Glass Bento Layout */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* Left Bento Card: Question + Working + Camera/Photo */}
        <LiquidGlassCard
          as="section"
          variant="light"
          hoverLift={false}
          className="rounded-[22px] flex flex-col min-h-0"
        >
          <div className="relative z-10 flex-1 min-h-0 overflow-y-auto p-5 space-y-3.5">
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-12 sm:col-span-5">
                <label
                  htmlFor="decoder-paper-code"
                  className="block text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1"
                >
                  Paper Reference
                </label>
                <input
                  id="decoder-paper-code"
                  type="text"
                  value={paperCode}
                  onChange={(e) => setPaperCode(e.target.value)}
                  placeholder="9701/22/M/J/24 Q1(b)"
                  className="w-full h-9 rounded-[10px] bg-black/[0.035] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] px-3 font-mono text-[12px] text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
                />
              </div>

              <div className="col-span-9 sm:col-span-5">
                <label
                  htmlFor="decoder-topic"
                  className="block text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1"
                >
                  Syllabus Topic
                </label>
                <select
                  id="decoder-topic"
                  value={topicId}
                  onChange={(e) => setTopicId(e.target.value)}
                  className="w-full h-9 rounded-[10px] bg-black/[0.035] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] px-2.5 text-[12px] text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
                >
                  {!currentTopicInSubject && activeTopic && (
                    <option value={activeTopic.id} className="bg-white dark:bg-[#1C1C1E]">
                      {activeTopic.subject} {activeTopic.code} {activeTopic.title}
                    </option>
                  )}
                  {subjectMeta.topics.map((t) => (
                    <option key={t.id} value={t.id} className="bg-white dark:bg-[#1C1C1E]">
                      {t.code} · {t.level} · {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-3 sm:col-span-2">
                <label
                  htmlFor="decoder-marks"
                  className="block text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1"
                >
                  Marks
                </label>
                <input
                  id="decoder-marks"
                  type="number"
                  min={1}
                  max={30}
                  value={marksAvailable}
                  onChange={(e) => setMarksAvailable(Number(e.target.value) || 1)}
                  className="w-full h-9 rounded-[10px] bg-black/[0.035] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] px-2.5 font-mono text-[12px] tabular-nums text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
                />
              </div>
            </div>

            {(() => {
              const selectedTopicMeta = getTopicById(topicId);
              if (!selectedTopicMeta) return null;
              return (
                <div className="rounded-[14px] bg-[#FF9F0A]/[0.09] dark:bg-[#FF9F0A]/[0.13] backdrop-blur-md border border-[#FF9F0A]/30 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.55),0_4px_14px_-6px_rgba(255,159,10,0.22)] px-3.5 py-2.5 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#9A5B00] dark:text-[#FFD60A] inline-flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3 shrink-0" />
                      <span>
                        {selectedTopicMeta.code} {selectedTopicMeta.level} Trap Guard
                      </span>
                    </span>
                    <span className="font-mono text-[10.5px] text-[#6E6E73] dark:text-[#A1A1A6] truncate max-w-[60%]">
                      {selectedTopicMeta.paperComponents.join(' · ')}
                    </span>
                  </div>
                  <p className="text-[11.5px] leading-snug text-[#3A3A3C] dark:text-[#E5E5EA]">
                    {selectedTopicMeta.examinerTraps[0]}
                  </p>
                </div>
              );
            })()}

            <div>
              <label
                htmlFor="decoder-question"
                className="block text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1"
              >
                Exam Question
              </label>
              <textarea
                id="decoder-question"
                rows={2}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="Paste the exact past paper question here..."
                className="w-full resize-none rounded-[12px] bg-black/[0.035] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] p-3 text-[13px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
              />
            </div>

            <div>
              <label
                htmlFor="decoder-ms"
                className="block text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1"
              >
                Official Mark Scheme Snippet (optional)
              </label>
              <textarea
                id="decoder-ms"
                rows={3}
                value={markSchemeText}
                onChange={(e) => setMarkSchemeText(e.target.value)}
                placeholder="Paste official M/A/B marking points if available..."
                className="w-full resize-none rounded-[12px] bg-black/[0.035] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] p-3 font-mono text-[11.5px] leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF]"
              />
            </div>

            {/* Camera / Upload Controls */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">
                  Your Working (photo or typed)
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={openCamera}
                    className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-3 py-1.5 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors whitespace-nowrap"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    <span>Open Camera</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.1] px-3 py-1.5 text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.09] dark:hover:bg-white/[0.16] transition-colors whitespace-nowrap"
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
                <div className="rounded-[12px] bg-black/[0.03] dark:bg-white/[0.06] border border-black/[0.05] dark:border-white/[0.08] p-2 flex items-center gap-3">
                  <img
                    src={capturedImage.dataUrl}
                    alt="Uploaded handwritten student working"
                    referrerPolicy="no-referrer"
                    className="h-12 w-20 object-cover rounded-[8px] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[12px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                      {capturedImage.sourceLabel}
                    </div>
                    <div className="text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                      Ready for vision grading
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCapturedImage(null)}
                    aria-label="Remove attached image"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#8E8E93] hover:text-[#FF3B30] hover:bg-black/[0.05] dark:hover:bg-white/[0.1]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <textarea
                aria-label="Your typed answer"
                rows={4}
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
          <div className="relative z-10 shrink-0 px-5 py-3 border-t border-black/[0.06] dark:border-white/[0.09] bg-white/55 dark:bg-white/[0.04] backdrop-blur-xl flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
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
              className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] disabled:opacity-60 transition-all shadow-[0_6px_18px_rgba(0,113,227,0.3),inset_0_1px_0.5px_rgba(255,255,255,0.4)] cursor-pointer"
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

        {/* Right Bento Card: Structured M/A/B Breakdown & Highlights */}
        <LiquidGlassCard
          as="section"
          variant="light"
          hoverLift={false}
          className="rounded-[22px] flex flex-col min-h-0"
        >
          <div className="relative z-10 flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-3.5">
          {!analysis ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-2.5 max-w-sm mx-auto py-12">
              <div className="h-11 w-11 rounded-2xl bg-black/[0.04] dark:bg-white/[0.08] flex items-center justify-center text-[#6E6E73] dark:text-[#98989D]">
                <BookOpen className="h-5 w-5" />
              </div>
              <div className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                Ready for strict CAIE grading
              </div>
              <p className="text-[13px] leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                Submit your typed answer or a handwritten photo on the left to inspect exact M / A / B mark awards and keyword highlights.
              </p>
            </div>
          ) : (
            <>
              {/* Score Header */}
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-black/[0.06] dark:border-white/[0.08]">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                    <span>
                      {analysis.isSample ? 'Sample examiner audit' : 'Live examiner audit'}
                    </span>
                    {activeTopic && (
                      <>
                        <span>·</span>
                        <span>
                          {activeTopic.code} {activeTopic.title}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-[13px] text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                    {analysis.examinerSummary}
                  </p>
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

              {/* M / A / B Mark Breakdown — Tactile Glass Rubric Pills */}
              <div className="space-y-2">
                <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                  Mark Breakdown (M / A / B)
                </h2>
                <div className="space-y-1.5">
                  {analysis.markBreakdown.map((item, idx) => (
                    <div
                      key={`${item.code}-${idx}`}
                      className={`rounded-[13px] px-3 py-2 flex items-start gap-2.5 border backdrop-blur-md transition-colors ${
                        item.awarded
                          ? 'bg-[#34C759]/[0.07] dark:bg-[#30D158]/[0.11] border-[#34C759]/25 dark:border-[#30D158]/30 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.6),0_3px_12px_-6px_rgba(52,199,89,0.28)]'
                          : 'bg-[#FF3B30]/[0.06] dark:bg-[#FF453A]/[0.1] border-[#FF3B30]/22 dark:border-[#FF453A]/28 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.45)]'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-bold border shrink-0 mt-0.5 backdrop-blur-sm ${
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
                      <div className="min-w-0 flex-1 text-[12px] leading-snug pt-0.5">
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
                          {item.reason}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Keyword Audit */}
              <div className="space-y-1.5">
                <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#98989D]">
                  Keyword Highlights
                </h2>
                <div className="divide-y divide-black/[0.05] dark:divide-white/[0.07] rounded-[13px] bg-white/45 dark:bg-white/[0.03] border border-white/65 dark:border-white/[0.08] px-3 py-1">
                  {analysis.keywordAudit.map((kw, idx) => (
                    <div
                      key={`${kw.term}-${idx}`}
                      className="flex items-start justify-between gap-4 text-[11.5px] py-1.5"
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10.5px] font-semibold border shrink-0 ${
                            kw.status === 'accepted'
                              ? 'bg-[#34C759]/12 border-[#34C759]/25 text-[#1D7A36] dark:bg-[#30D158]/16 dark:border-[#30D158]/30 dark:text-[#4DE074]'
                              : 'bg-[#FF3B30]/10 border-[#FF3B30]/25 text-[#C62828] dark:bg-[#FF453A]/15 dark:border-[#FF453A]/30 dark:text-[#FF6961]'
                          }`}
                        >
                          {kw.status === 'accepted' ? 'Accepted' : 'Missing'}
                        </span>
                        <span className="font-mono font-medium text-[#1D1D1F] dark:text-[#F5F5F7] pt-0.5">
                          {kw.term}
                        </span>
                      </div>
                      <span className="text-[#6E6E73] dark:text-[#98989D] text-right max-w-[52%] pt-0.5">
                        {kw.note}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Examiners Reject This */}
              <div className="rounded-[14px] bg-[#FF9F0A]/[0.09] dark:bg-[#FF9F0A]/[0.13] backdrop-blur-md border border-[#FF9F0A]/30 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.5),0_4px_16px_-6px_rgba(255,159,10,0.22)] px-3.5 py-2.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#9A5B00] dark:text-[#FFD60A]">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span>Why Examiners Reject This</span>
                </div>
                <p className="text-[12px] leading-snug text-[#3A3A3C] dark:text-[#F5F5F7]">
                  {analysis.rejectionReason}
                </p>
              </div>

              {/* Full-Mark Rewritten Answer */}
              <div className="rounded-[14px] bg-[#34C759]/[0.06] dark:bg-[#30D158]/[0.08] border border-[#34C759]/20 dark:border-[#30D158]/22 px-3.5 py-2.5 space-y-1">
                <h2 className="text-[11.5px] font-semibold text-[#1D7A36] dark:text-[#4DE074]">
                  Full-Mark Model Answer
                </h2>
                <p className="text-[12.5px] leading-snug text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {analysis.modelAnswer}
                </p>
              </div>
            </>
          )}
          </div>
        </LiquidGlassCard>
      </div>

      {/* WebRTC Camera Capture Modal */}
      {cameraOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xl p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Capture handwritten working"
        >
          <div className="w-full max-w-xl rounded-[24px] bg-[#1C1C1E] border border-white/10 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <span className="text-[14px] font-semibold text-white">
                Capture Handwritten Working
              </span>
              <button
                type="button"
                onClick={stopCamera}
                aria-label="Close camera"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-video bg-black">
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-end gap-2 px-5 py-3.5 border-t border-white/10">
              <button
                type="button"
                onClick={stopCamera}
                className="rounded-full bg-white/10 px-4 py-1.5 text-[12.5px] font-medium text-white hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={takeSnapshot}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0A84FF] px-4 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#409CFF] transition-colors"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Take Photo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
